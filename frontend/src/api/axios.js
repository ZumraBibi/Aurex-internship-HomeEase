import axios from 'axios';

const API = axios.create({
  baseURL: 'https://aurex-internship-homeease-production.up.railway.app',
/api',
});

API.interceptors.request.use((req) => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  if (userInfo && userInfo.token) {
    req.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return req;
});

export default API;
