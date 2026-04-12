import { useQuery } from "@tanstack/react-query"
import { userService } from "../service/user.service"

export const useGetAuthUser=()=>{
    const {data,isLoading,error} = useQuery({
        queryKey : ['authuser'],
        queryFn:async()=>{
            const res= await userService.getUser()
            return res?.data || null
        },
        retry:false,
        staleTime:5*60*1000
    })

    return {userdata:data,userLoading:isLoading,userError:error}
}