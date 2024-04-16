import { get, put } from './request';
// import { message } from 'antd';

export async function getStore () {
  const { store } = await get('/store');
  return store.store;
}

export async function putStore (store) {
  const result = await put('/store', { store });
  return result;
}
