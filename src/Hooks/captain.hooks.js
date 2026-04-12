import { useQuery } from "@tanstack/react-query"
import { captainService } from "../service/captain.service"

export const useGetAuthCaptain=()=>{
    const {data,isLoading,error}= useQuery({
        queryKey:['authcaptain'],
        queryFn:async()=>{
            const res=await captainService.getCaptain()
            return res?.data || null
        },
        retry:false,
        staleTime:5*60*1000
    })
    return {captaindata:data,captainloading:isLoading,captainerror:error}
}