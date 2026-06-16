import axios from 'axios';

const instance = axios.create({
  baseURL: "https://auto-backend-lnzj.onrender.com",
});

instance.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export default instance;