import axios from "axios"
import { BASE_URL } from "../config/env"
import { getItem as getStorage } from "../utils/storage"  
import store from "../store"
import { logout } from "../store/auth/auth.slice"

// axios instance + bearer token interceptor


const http = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

http.interceptors.request.use((config) => {
  const token = store.getState().auth.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // If 401 Unauthorized, log out the user
      store.dispatch(logout())
      // Optional: Redirect to login page if not handled by ProtectedRoute
      // window.location.href = '/login'; 
    }
    return Promise.reject(error)
  }
)

export default http