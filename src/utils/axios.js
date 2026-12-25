import axios from "axios";
import {BASE_URL} from "./constants";
import store from "./appStore";
import { removeUser } from "./userSlice";
import router from "../router";

const api = axios.create({
    baseURL:BASE_URL,
    withCredentials:true
})
api.interceptors.response.use(
    (response)=>response,
    (error)=>{
        if(error.response.status === 401){
            store.dispatch(removeUser());
            router.navigate("/");
        }
        return Promise.reject(error)
    }
)
export default api;