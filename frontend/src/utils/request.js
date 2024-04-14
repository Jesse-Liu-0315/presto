import { message } from 'antd';

import config from '../config.json';
const BASE_URL = `http://localhost:${config.BACKEND_PORT}`;

export function get (url) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('token')
    },
  })
    .then(response =>
      response.json().then(body => {
        if (response.ok) {
          return body;
        } else {
          // message.error(body.error || 'An error occurred');
          throw new Error(body.error || 'An error occurred');
        }
      })
    )
    .catch(error => {
      message.error(error.message || 'An error occurred during GET request');
      throw error;
    });
}

export function post (url, data) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('token')
    },
    body: JSON.stringify(data),
  })
    .then(response =>
      response.json().then(body => {
        if (response.ok) {
          return body;
        } else {
          // message.error(body.error || 'An error occurred');
          throw new Error(body.error || 'An error occurred');
        }
      })
    )
    .catch(error => {
      message.error(error.message || 'An error occurred during POST request');
      throw error;
    });
}

export function put (url, data) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('token')
    },
    body: JSON.stringify(data),
  })
    .then(response =>
      response.json().then(body => {
        if (response.ok) {
          return body;
        } else {
          // message.error(body.error || 'An error occurred');
          throw new Error(body.error || 'An error occurred');
        }
      })
    )
    .catch(error => {
      message.error(error.message || 'An error occurred during PUT request');
      throw error;
    });
}

export default { get, post, put };
