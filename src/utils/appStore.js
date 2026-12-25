import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice"
import notificationSlice from "./notificationSlice"

const appStore = configureStore({
    reducer:{
        user: userSlice,
        notification:notificationSlice
    }
})
export default appStore;