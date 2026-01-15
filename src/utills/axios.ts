// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default api;
import axios from "axios";

const API_KEY = "46a63781--019bc0ce-af09-74e3-b688-a12f1f7b324a";

/**
 * Common config
 */
const commonConfig = {
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY,
  },
};

/**
 * Auth API
 */
export const authApi = axios.create({
  baseURL: "https://assignment.theregiment.in/auth",
  ...commonConfig,
});

/**
 * Users API
 */
export const usersApi = axios.create({
  baseURL: "https://assignment.theregiment.in/users",
  ...commonConfig,
});

/**
 * Todos API
 */
export const todosApi = axios.create({
  baseURL: "https://assignment.theregiment.in/todos",
  ...commonConfig,
});

/**
 * Attach token interceptor
 */
const attachToken = (api: any) => {
  api.interceptors.request.use((config: any) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (res: any) => res,
    (err: any) => {
      if (err.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/login";
      }
      return Promise.reject(err);
    }
  );
};

attachToken(authApi);
attachToken(usersApi);
attachToken(todosApi);
