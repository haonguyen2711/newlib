import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Cấu hình base URL cho API
const api = axios.create({
  baseURL: 'http://localhost8081/api', 
  timeout: 10000,
});

// Thêm interceptor để tự động gắn token vào header
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Xử lý response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Xử lý khi token hết hạn
      console.log('Phiên đăng nhập hết hạn');
      // Có thể thêm logic đăng xuất ở đây
    }
    return Promise.reject(error);
  }
);

export default api;