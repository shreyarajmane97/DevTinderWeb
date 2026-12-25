import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "./axios"

export const fetchUnreadCount = createAsyncThunk(
    "/notification/getCount",
    async(_,{rejectWithValue})=>{
        try{
            const res = await api.get("/request/unreadCount");
            if(res.status === 200){
                return res.data.count;
            }
        }catch(error){
            return rejectWithValue(error.response.data);
        }
    }
)
const notificationSlice = createSlice({
    name:"notification",
    initialState:{
        unreadCount:0,
        notificationCount:0
    },
    reducers:{
        incrementUnreadCount:(state,action)=>{
            state.unreadCount += 1;
        },
        setUnreadCount:(state,action)=>{
            state.unreadCount = action.payload;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchUnreadCount.fulfilled,(state,action)=>{
            state.unreadCount = action.payload;
        })
    }
})
export const {incrementUnreadCount,setUnreadCount} = notificationSlice.actions;
export default notificationSlice.reducer;