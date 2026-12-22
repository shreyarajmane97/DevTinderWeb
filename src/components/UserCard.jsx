import { Card, Button, Alert } from '@mui/material';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
import { BASE_URL } from '../utils/constants';

const UserCard = ({ user,onRequestSent }) => {
    const { firstName, lastName, age, gender, photoUrl, about, skills } = user;
    console.log('111')
    const [isShowAlert, setIsShowAlert] = useState(true);
    const [alertSeverity, setAlertSeverity] = useState("");
    const [alertMessage, setAlertMessage] = useState("");

    const handleIntrested = async (toUserId) => {
        try {
            const res = await axios.post(BASE_URL + "/request/send/" + "interested" + "/" + toUserId, {}, { withCredentials: true });
            if (res.status === 200) {
                setAlertSeverity("success");
                setAlertMessage("Request sent successfully!");
                onRequestSent();
            }
        } catch (err) {
            setAlertSeverity("error");
            setAlertMessage(err?.message)
            console.log(err)
        }
    }
    const handleIgnore = async (toUserId) => {
        try {
            const res = await axios.post(BASE_URL+"/request/send/"+"ignored" + "/" + toUserId,{}, { withCredentials: true });
            if (res.status === 200) {
                setAlertSeverity("success");
                setAlertMessage("Request ignored successfully!");
                onRequestSent();
            }
        } catch (err) {
            setAlertSeverity("error");
            setAlertMessage(err?.message)
            console.log(err)
        }
    }

    useEffect(() => {
        if (isShowAlert) {
            const alertTimer = setTimeout(() => {
                setIsShowAlert(false);
            }, 3000)
            return () => clearTimeout(alertTimer)
        }
    }, [isShowAlert])

    if (!user) {
        return <h2>Loading...</h2>;
    }
    return (

        <div style={{
            display: "flex",
            justifyContent: "center", alignItems: "center", minHeight: "90vh"
        }}>
            <Card sx={{ width: 345, minHeight: 420 }}>
                <CardActionArea>
                    <CardMedia
                        component="img"
                        height="340"
                        image={user.photoUrl}
                        alt="green iguana"
                    />
                    <CardContent>
                        <div style={{ fontSize: "25px" }}>
                            {firstName} {lastName}
                        </div>
                        <div>
                            {age} {gender}
                        </div>
                        <div>
                            {skills.join(",")}
                        </div>
                        <div>
                            {about}
                        </div>
                    </CardContent>
                </CardActionArea>
                <Button type="button" onClick={() => handleIgnore(user._id)}>
                    Ignore
                </Button>
                <Button type="button" onClick={() => handleIntrested(user._id)}>
                    Intrested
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
        </div>
    );
}
export default UserCard;