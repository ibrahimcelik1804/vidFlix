import axios from 'axios';
import { BASE_URL } from './url';
import { Api_Key } from '../utils/constant';

const Client = axios.create({
  baseURL: BASE_URL,
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${Api_Key}`,
  },
});

Client.interceptors.request.use(config => {
  config.params = {
    ...config.params,
    language: 'tr-TR',
    page: 2,
  };

  return config;
});

export default Client;
