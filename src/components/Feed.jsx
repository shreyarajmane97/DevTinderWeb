import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { BASE_URL } from "../utils/constants";
import  UserCard  from "./UserCard";


export default function Feed() {
    const [userFeed, setUserFeed] = useState([]);
    const fetchUserFeed = async () => {
            try {
                const res = await axios.get(BASE_URL + "/feed", { withCredentials: true })
                if (res.status === 200) {
                    console.log(res.data);
                    setUserFeed(res.data);
                }

            } catch (err) {
                console.log(err)
            }
        }
    useEffect(() => {
        fetchUserFeed()
    }, []);
    return (
        <div>
            {userFeed.length > 0 ? (<UserCard user={userFeed[0]} onRequestSent={fetchUserFeed}></UserCard>) : (<h2>Loading...</h2>)}
        </div>
    )
}