import axios from "axios";
import { useAuthStore } from "../store/authStore";
const authAxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Accept-Language": localStorage.getItem("language") || "en",
    }
}); 

authAxiosInstance.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }
); 
export default authAxiosInstance;