import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "./axios";

export const fetchUser = createAsyncThunk("/user/getProfile",async(_,{rejectWithValue})=>{
    try{
        const res = await api.get("/profile/view");
        return res.data;
    }catch(error){
        return rejectWithValue(error.response?.data);
    }
})

const userSlice = createSlice({
    name:"user",
    initialState:{data:null,loading:false,error:null},
    reducers:{
        addUser:(state,action)=>{
            state.data =  action.payload;
        },
        removeUser:(state,action)=>{
           state.data = null;
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(fetchUser.pending,(state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUser.fulfilled,(state,action)=>{
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchUser.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
                state.data = null;
            })
    }
})
export const {addUser,removeUser} = userSlice.actions;
export default userSlice.reducer;