import fs from 'fs';
import jwt from 'jsonwebtoken';
import AsyncLock from 'async-lock';
import { InputError, AccessError, } from './error';

const lock = new AsyncLock();

const JWT_SECRET = 'llamallamaduck';
const DATABASE_FILE = './database.json';

/***************************************************************
                       State Management
***************************************************************/

let admins = {};
// {
//   "admins": {
//     "jesse@example.com": {
//       "name": "Jesse",
//       "password": "123456", // 这里的密码是明文存储的，实际应用中应该使用哈希函数进行加密存储
//       "store": {
//         "123456789": {// 这里的store是一个对象，键是PPT的ID，值是PPT的内容（id是nanoid随机生成的）
//           "title": "我的第一个PPT",
//           "description": "项目介绍",
//           "content": []
//         }
//       }
//     },
//     "test@example.com": {
//       "name": "Test",
//       "password": "abcdef",
//       "store": {}
//     }
//   }
// }

const sessionTimeouts = {};

const update = (admins) =>
  new Promise((resolve, reject) => {
    lock.acquire('saveData', () => {
      try {
        fs.writeFileSync(DATABASE_FILE, JSON.stringify({
          admins,
        }, null, 2));
        resolve();
      } catch {
        reject(new Error('Writing to database failed'));
      }
    });
  });

// 当调用api成功时（或后端启动，文件不存在），将当前的admins状态写入数据库文件
export const save = () => update(admins);
export const reset = () => {
  update({});
  admins = {};
};

// 在执行npm start时，自动执行读取数据库文件的操作
// 若数据库不存在，则创建一个新的数据库文件
try {
  const data = JSON.parse(fs.readFileSync(DATABASE_FILE));
  admins = data.admins;
} catch {
  console.log('WARNING: No database found, create a new one');
  save();
}

/***************************************************************
                       Helper Functions
***************************************************************/

// 确保同一时间只有一个操作能读写内存中的 admins 用户数据，防止多个请求同时修改状态导致数据错乱。
// 有bug的地方是，若一个用户在登录后，马上又发起了另一个请求（比如修改store），可能会导致前一个请求还没完成就被后一个请求覆盖了，导致数据丢失。
export const userLock = callback => new Promise((resolve, reject) => {
  lock.acquire('userAuthLock', callback(resolve, reject));
});

/***************************************************************
                       Auth Functions
***************************************************************/

export const getEmailFromAuthorization = authorization => {
  try {
    const token = authorization.replace('Bearer ', '');
    // 使用 jwt.verify() 验证 Token， 如果验证成功，返回解码后的 payload，其中包含 email 信息
    const { email, } = jwt.verify(token, JWT_SECRET);
    if (!(email in admins)) {
      throw new AccessError('Invalid Token');
    }
    return email;
  } catch {
    throw new AccessError('Invalid token');
  }
};

export const login = (email, password) => userLock((resolve, reject) => {
  if (email in admins) {
    if (admins[email].password === password) {
      // 生成一个新的 JWT Token，包含用户的 email 信息，并使用后端的密钥进行签名
      // { email }	Token 携带的用户身份信息
      // JWT_SECRET	后端用于签名和验证的密钥
      // { algorithm: 'HS256' }	指定签名算法
      resolve(jwt.sign({ email, }, JWT_SECRET, { algorithm: 'HS256', }));
    }
  }
  reject(new InputError('Invalid username or password'));
});

export const logout = (email) => userLock((resolve, reject) => {
  admins[email].sessionActive = false;
  resolve();
});

export const register = (email, password, name) => userLock((resolve, reject) => {
  if (email in admins) {
    return reject(new InputError('Email address already registered'));
  }
  admins[email] = {
    name,
    password,
    store: {},
  };
  // 生成一个新的 JWT Token，包含用户的 email 信息，并使用后端的密钥进行签名
  // { email }	Token 携带的用户身份信息
  // JWT_SECRET	后端用于签名和验证的密钥
  // { algorithm: 'HS256' }	指定签名算法
  const token = jwt.sign({ email, }, JWT_SECRET, { algorithm: 'HS256', });
  resolve(token);
});

/***************************************************************
                       Store Functions
***************************************************************/

export const getStore = (email) => userLock((resolve, reject) => {
  resolve({ store: admins[email].store });
});

export const setStore = (email, store) => userLock((resolve, reject) => {
  admins[email].store = store;
  resolve();
});