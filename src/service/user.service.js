import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    // withCredentials: true
})

console.log(API().baseURL);
console.log(import.meta.env.BASE_URL);

const token = localStorage.getItem("token")

class UserService {
    async registerUser(userdata) {
        try {
            const response = await API.post("/api/user/register", userdata)
            if (response?.data) {
                return this.loginUser({ email: userdata?.email, password: userdata?.password })
            } else {
                return null
            }
        } catch (error) {
            throw error.response?.data?.message || "Registeration Failed"
        }
    }
    async loginUser({ email, password }) {
        try {
            const response = await API.post("/api/user/login", { email, password })
            if(response?.data){
                localStorage.setItem("token",response?.data?.data?.token)
                return response?.data || null
            }
            return null;
        } catch (error) {
            throw error.response?.data?.message || "Login failed Failed"
        }
    }
    async getUser() {
        try {
            const response = await API.get("/api/user/get-me",{headers:{Authorization:`Bearer ${token}`}})
            return response?.data || null
        } catch (error) {
            throw error.response?.data?.message || "Registeration Failed"
        }
    }
      async logoutUser() {
        try {
            const response = await API.post("/api/user/logout",{},{headers:{Authorization:`Bearer ${token}`}})
            return response?.data || null
        } catch (error) {
            throw error.response?.data?.message || "Registeration Failed"
        }
    }
}

export const userService = new UserService()