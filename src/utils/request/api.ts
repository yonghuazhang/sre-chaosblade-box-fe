import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// 创建 axios 实例
const axiosInstance = axios.create({
  timeout: 30000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token 等认证信息
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error: AxiosError) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // 统一处理响应数据
    const { data } = response;
    
    // 如果后端返回的数据结构是 { success: true, result: {...} }
    if (data && typeof data === 'object') {
      // 直接返回 data，保持后端原始结构
      return data;
    }
    
    return data;
  },
  (error: AxiosError) => {
    // 统一错误处理
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          console.error('请求参数错误');
          break;
        case 401:
          console.error('未授权，请重新登录');
          // 可以在这里跳转到登录页
          break;
        case 403:
          console.error('拒绝访问');
          break;
        case 404:
          console.error('请求的资源不存在');
          break;
        case 405:
          console.error('请求方法不允许');
          break;
        case 500:
          console.error('服务器内部错误');
          break;
        default:
          console.error(`请求失败: ${status}`);
      }
      
      return Promise.reject(data || error);
    } else if (error.request) {
      console.error('网络错误，请检查网络连接');
      return Promise.reject(new Error('网络错误'));
    } else {
      console.error('请求配置错误:', error.message);
      return Promise.reject(error);
    }
  }
);

// 封装 request 方法
interface RequestConfig extends AxiosRequestConfig {
  data?: any;
}

const request = async <T = any>(
  url: string,
  config?: RequestConfig
): Promise<T> => {
  try {
    const response = await axiosInstance({
      url,
      ...config,
    });
    return response as T;
  } catch (error) {
    throw error;
  }
};

export default request;
