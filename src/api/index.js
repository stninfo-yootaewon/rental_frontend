import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true,
});

// 응답이 { success, data, error } 모양이라 data 만 꺼내서 res.data 로 바로 쓰게 한다
api.interceptors.response.use((res) => {
    res.data = res.data.data;
    return res;
});

export function getErrorMessage(err, defaultMessage) {
    if (err.response && err.response.data && err.response.data.error) {
        return err.response.data.error;
    }
    return defaultMessage;
}

export default api;
