import { Navigate } from "react-router-dom"

export const PublicRoute=({children})=>{
    const token  = localStorage.getItem("token")
    // console.log("token: ",token);
    
    if(token){
        return <Navigate to="/home" replace/>
    }
    return children
}