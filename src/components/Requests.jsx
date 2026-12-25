import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { Card, Button, Alert } from '@mui/material';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import api from "../utils/axios";
import { useDispatch } from "react-redux";
import { setUnreadCount } from "../utils/notificationSlice";

const Requests=()=>{
    const [pendingRequests,setPendingRequests] = useState([]);
    const [isShowAlert,setIsShowAlert] = useState(false);
    const [alertMessage,setAlertMessage] = useState("");
    const [alertSeverity,setAlertSeverity] = useState("");
    const [isRefreshCount,setIsRefreshCount] = useState(false);

    const dispatch = useDispatch();

    useEffect(()=>{
        if(isRefreshCount){
            const markRequestAsRead = async()=>{
                try{
                    const res = await api.patch("/request/markAsRead");
                    if(res.status === 200){
                        dispatch(setUnreadCount(0));
                        setIsRefreshCount(false);
                    }
                }catch(error){
                   setAlertSeverity("error");
                    setAlertMessage(error?.response?.data);
                    setIsShowAlert(true);
                }
            }
            markRequestAsRead();
        }
    },[isRefreshCount]);

    const getRequests = async()=>{
        try{
            const res= await axios.get(BASE_URL+"/user/requests/received",{withCredentials:true});
            if(res.status === 200){
                setIsRefreshCount(true);
                console.log(res.data);
                setPendingRequests(res?.data?.data);
            }
        }catch(error){
            setAlertSeverity("error");
            setAlertMessage(error?.response?.data);
            setIsShowAlert(true);
        }
    }
    useEffect(()=>{
        if(isShowAlert){
            const alertTimer = setTimeout(()=>{
                setIsShowAlert(false)
            },3000)
            return () => clearTimeout(alertTimer);
        }
    },[isShowAlert])

    useEffect(()=>{
        getRequests();
    },[])

    const handleAccept=async(requestId)=>{
        try{
            const res = await api.post("/request/review/accepted/"+ requestId,{});
            if(res.status === 200){
                setAlertSeverity("success");
                setAlertMessage("Request Accepted Successfully!");
                setIsShowAlert(true);
                getRequests();
            }
        }catch(err){
            setAlertSeverity("error");
            setAlertMessage(error?.response?.data);
            setIsShowAlert(true);
        }
    }
    const handleReject=async(requestId)=>{
        try{
            const res = await api.post("/request/review/accepted/"+ requestId,{});
            if(res.status === 200){
                setAlertSeverity("success");
                setAlertMessage("Request Rejected Successfully!");
                setIsShowAlert(true);
                getRequests();
            }
        }catch(err){
            setAlertSeverity("error");
            setAlertMessage(error?.response?.data);
            setIsShowAlert(true);
        }
    }
    return(
       <>
       {pendingRequests?.length > 0 ? (  <div style={{
            display: "flex",
            justifyContent: "center", alignItems: "center", minHeight: "90vh"
        }}>
            <Card sx={{ width: 345, minHeight: 420 }}>
                <CardActionArea>
                    <CardMedia
                        component="img"
                        height="340"
                        image={pendingRequests[0]?.fromUserId?.photoUrl}
                        alt="image"
                    />
                    <CardContent>
                        <div style={{ fontSize: "25px" }}>
                            {pendingRequests[0]?.fromUserId?.firstName} {pendingRequests[0]?.fromUserId?.lastName}
                        </div>
                        <div>
                            {pendingRequests[0]?.fromUserId?.age} {pendingRequests[0]?.fromUserId?.gender}
                        </div>
                        <div>
                            {pendingRequests[0]?.fromUserId?.skills.join(",")}
                        </div>
                        <div>
                            {pendingRequests[0]?.fromUserId?.about}
                        </div>
                    </CardContent>
                </CardActionArea>
                <Button type="button" onClick={()=> handleAccept(pendingRequests[0]?._id)}>
                    Accept
                </Button>
                <Button type="button" onClick={() => handleReject(pendingRequests[0]?._id)}>
                    Reject
                </Button>
            </Card>

            <div>
                {isShowAlert && <Alert
                    severity={alertSeverity}
                    onClose={() => setIsShowAlert(false)}
                    sx={{
                        position: "absolute",
                        top: 46,
                        right: 16,
                        zIndex: 9999,
                        minWidth: "250px"
                    }}
                >
                    {alertMessage}
                </Alert>}
            </div>
        </div>) : (<div>No requests found</div>)}
       </>
    )
}
export default Requests;