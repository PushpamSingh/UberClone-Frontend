import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: true
})

class CaptainService {
    async registerCaptain(captaindata) {
        try {
            const response = await API.post("/api/captain/create-captain", captaindata)
            if (response?.data) {
                return this.loginUser({ email: captaindata?.email, password: captaindata?.password })
            } else {
                return null
            }
        } catch (error) {
            throw error.response?.data?.message || "Registeration Failed"
        }
    }
    async loginCaptain({ email, password }) {
        try {
            const response = await API.post("/api/captain/login-captain", { email, password })
             if(response?.data){
                localStorage.setItem("captain_token",response?.data?.data?.token)
                return response?.data || null
            }
            return null
        } catch (error) {
            throw error.response?.data?.message || "Log in Failed"
        }
    }
    async getCaptain() {
        try {
            const token = localStorage.getItem("captain_token")
            const response = await API.get("/api/captain/get-capatin",{headers:{Authorization:`Bearer ${token}`}})
            return response?.data || null
        } catch (error) {
            throw error.response?.data?.message || "Failed to fetch captain"
        }
    }
      async logoutCaptain() {
        try {
            const token = localStorage.getItem("captain_token")
            const response = await API.post("/api/captain/logout-captain",{},{headers:{Authorization:`Bearer ${token}`}})
            return response?.data || null
        } catch (error) {
            throw error.response?.data?.message || "log out Failed"
        }
    }
}

export const captainService = new CaptainService()