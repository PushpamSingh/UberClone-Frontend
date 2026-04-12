import { createSlice } from "@reduxjs/toolkit";

const initialState={
        user:null,
        isAuthenticated:false,
        loading:false,
        error:null
    }
const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        setuser:(state,action)=>{
            state.user=action.payload,
            state.loading=false,
            state.error=null,
            state.isAuthenticated=true
        },

        setLoading:(state)=>{
            state.loading=true
        },

        setError:(state,action)=>{
            state.error=action.payload,
            state.loading=false,
            state.isAuthenticated=false,
            state.user=null
        },

        loggedout:(state)=>{
            state.user=null,
            state.isAuthenticated=false,
            state.loading=false,
            state.error=null
        }
    }
})

export const {
    setuser,
    setLoading,
    setError,
    loggedout
} = authSlice.actions

export default authSlice.reducer