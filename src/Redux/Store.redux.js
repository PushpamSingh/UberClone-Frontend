import {configureStore} from "@reduxjs/toolkit"
import authReducer from "./userSlice.redux.js"
const store= configureStore({
    reducer:{
        auth:authReducer
    }
})

export default store