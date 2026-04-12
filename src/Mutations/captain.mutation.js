import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useDispatch } from "react-redux"
import { captainService } from "../service/captain.service"
import { loggedout, setuser } from "../Redux/userSlice.redux"


export const useCreateCaptain = () => {
const dispatch = useDispatch()
const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (captaindata) => {
            const res = await captainService.registerCaptain(captaindata)
            return res?.data || null
        },
        onSuccess: (data) => {
            dispatch(setuser(data || null))
            queryClient.invalidateQueries(["autcaptain"])
        },
        onError: (error) => {
            dispatch(setError(error || "Failed to create captain"))
            queryClient.invalidateQueries(["autcaptain"])
        }
    })

    return mutation
}

export const useLogincaptain = () => {
    const dispatch = useDispatch()
const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn : async(captaindata)=>{
            const res = await captainService.loginCaptain(captaindata)
            return res?.data || null
        },
        onSuccess : (data)=>{
            dispatch(setuser(data || null))
            queryClient.invalidateQueries(['autcaptain'])
        },
        onError:(error)=>{
            dispatch(setError(error || "failed to login captain"))
            queryClient.invalidateQueries(['autcaptain'])
        }
    })

    return mutation
}

export const useLogoutcaptain=()=>{
    const dispatch = useDispatch()
const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn:async()=>{
            const res = captainService.logoutCaptain()
            return res?.data || null
        },
        onSuccess:()=>{
            dispatch(loggedout())
            queryClient.invalidateQueries(['autcaptain'])
        },
        onError:()=>{
             dispatch(loggedout())
            queryClient.invalidateQueries(['autcaptain'])
        }
    })
    return mutation
}