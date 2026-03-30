import { boot } from 'quasar/wrappers';
import type { AxiosInstance } from 'axios';
import axios from 'axios';

const host = import.meta.env.VITE_API_URL;

// Create axios instance
const appApi: AxiosInstance = axios.create({
  baseURL: host,
  timeout: 60000,
  withCredentials: true,
});

export default boot(({ app }) => {
  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$appApi = appApi;
});

export { appApi };
