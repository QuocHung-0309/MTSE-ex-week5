import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL
});

// Thêm interceptor để thêm token nếu có
instance.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// Xử lý response, throw lỗi để caller xử lý
instance.interceptors.response.use(
  function (response) {
    // Nếu response có data thì trả về data
    if (response && response.data) return response.data;
    return response;
  },
  function (error) {
    // Bắt lỗi 401, có thể xử lý global logout ở đây hoặc để caller xử lý
    if (error.response && error.response.status === 401) {
      // Ví dụ: localStorage.removeItem("access_token");
      // window.location.href = "/login";
    }
    return Promise.reject(error);  // quan trọng: throw lỗi cho caller xử lý
  }
);

export default instance;
