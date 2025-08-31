import axios from 'axios'


const api = axios.create({
    baseURL: 'https://fakestoreapi.com',
    timeout: 10000
})


// basic interceptors for errors/logging
api.interceptors.response.use(
    (res) => res,
    (error) => {
        const message = error?.response?.data?.message || error.message || 'Unexpected error'
        return Promise.reject(new Error(message))
    }
)


export default api