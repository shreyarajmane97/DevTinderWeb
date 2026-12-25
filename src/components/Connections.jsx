import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useState } from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import api from "../utils/axios";


const Connections = () => {
    const [userConnections, setUserConnections] = useState([]);
    useEffect(() => {
        const getConnections = async () => {
            try {
                const res = await api.get("/user/connections")
                if (res.status === 200) {
                    setUserConnections(res?.data?.connectionReq);
                    console.log('connections', res)
                }
            } catch (err) {
                console.log(err)
            }
        }
        getConnections();
    }, [])
    return (
        <>
            {userConnections.length > 0 ? (userConnections.map((user) => (
                <div style={{display:"flex",justifyContent:"center",margin:15}}>
                <Card sx={{display:"flex",width:"35%",backgroundColor:"whitesmoke" }} key={user?.connectedUser?._id}>
                    <CardActionArea style={{ display: "flex",justifyContent:"start" }}>
                        <CardMedia
                            component="img"
                            sx={{
                                width: 100,
                                height: 100,
                                objectFit: "cover"
                            }}
                            image={user?.connectedUser?.photoUrl}
                            alt="image"
                        />
                        <CardContent>
                            <div>
                                {user?.connectedUser?.firstName} {user?.connectedUser?.lastName}
                            </div>
                            <div>
                                {user?.connectedUser?.age} {user?.connectedUser?.gender}
                            </div>
                            <div>
                                {user?.connectedUser?.skills.join(",")}
                            </div>
                            <div>
                                {user?.connectedUser?.about}
                            </div>
                        </CardContent>
                    </CardActionArea>
                </Card>
                </div>
            ))) : (<div>No connections found</div>)}
        </>
    )
}
export default Connections;