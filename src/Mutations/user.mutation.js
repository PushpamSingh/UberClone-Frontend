import { useMutation, useQueryClient } from "@tanstack/react-query"
import { userService } from "../service/user.service"
import { useDispatch } from "react-redux"
import { loggedout, setError, setuser } from "../Redux/userSlice.redux"


export const useCreateUser = () => {
    const dispatch = useDispatch()
    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (userdata) => {
            const res = await userService.registerUser(userdata)
            return res?.data || null
        },
        onSuccess: (data) => {
            dispatch(setuser(data || null))
            queryClient.invalidateQueries(["autuser"])
        },
        onError: (error) => {
            dispatch(setError(error || "Failed to create user"))
            queryClient.invalidateQueries(["autuser"])
        }
    })

    return mutation
}

export const useLoginuser = () => {
    const dispatch = useDispatch()
    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (userdata) => {
            const res = await userService.loginUser(userdata)
            return res?.data || null
        },
        onSuccess: (data) => {
            dispatch(setuser(data || null))
            queryClient.invalidateQueries(['authuser'])
        },
        onError: (error) => {
            dispatch(setError(error || "failed to login user"))
            queryClient.invalidateQueries(['authuser'])
        }
    })

    return mutation
}

export const useLogoutuser = () => {
    const dispatch = useDispatch()
    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: async () => {
            const res = userService.logoutUser()
            return res?.data || null
        },
        onSuccess: () => {
            dispatch(loggedout())
            queryClient.invalidateQueries(['authuser'])
        },
        onError: () => {
            dispatch(loggedout())
            queryClient.invalidateQueries(['authuser'])
        }
    })
    return mutation
}