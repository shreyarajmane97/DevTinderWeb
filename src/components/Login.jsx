import {Alert,Paper,Button,TextField,Box} from "@mui/material"
import { useState ,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from "../utils/axios";

export default function Login() {
    const [emailId, setEmail] = useState("ssr@gmail.com");
    const [password, setPassword] = useState("ssr");
    const [emailError,setEmailError] = useState("");
    const [passwordError,setPasswordError] = useState("");
    const [isShowAlert, setIsShowAlert] = useState(false);
    const [alertMessage,setAlertMessage] = useState("");
    const [alertSeverity,setAlertSeverity] = useState("success");

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(()=>{
        if(isShowAlert){
            const alertTimer = setTimeout(()=>{
                setIsShowAlert(false);
            },3000)
            return () => clearTimeout(alertTimer);
        }
    },[isShowAlert])

    const handleLogin = async () => {
        setEmailError("");
        setPasswordError("");
        let isValid = true;

        if(!emailId.trim()){
            setEmailError("EmailId is required");
            isValid = false;
        } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailId)){
            setEmailError("Please enter valid email");
            isValid = false;
        }
        if(!password.trim()){
            setPasswordError("Password is required");
            isValid = false;
        } 
        if(!isValid){
            return
        }
        try {
            const res = await api.post("/login", { emailId, password });
            if (res.status === 200) {
                navigate("/user/feed");
                setAlertMessage("Login Successful!");
                setAlertSeverity("success");
                setIsShowAlert(true);
            }
        } catch (err) {
            console.log(err);
            setAlertSeverity("error")
            setAlertMessage(err?.response?.data);
            setIsShowAlert(true);
        }
    }
    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    }
    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    }
    const handleSignUp=()=>{
        navigate("/signUp");
    }
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "teal",
            minHeight: "100vh"
        }}>
            <Paper
                elevation={5}
                sx={{
                    width: "90%",
                    maxWidth: "400px",
                    p: 4,
                    borderRadius: 3
                }}
            >
                <Box component="form" sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    maxWidth: "400px"
                }}>
                    <TextField
                        label="Email"
                        type="email"
                        value={emailId}
                        onChange={handleEmailChange}
                        fullWidth
                        required
                        error={Boolean(emailError)}
                        helperText={emailError}
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={handlePasswordChange}
                        fullWidth
                        required
                        error={Boolean(passwordError)}
                        helperText={passwordError}
                    />
                    <div>
                    <Button type="button" variant="contained" onClick={handleLogin}>
                        Login
                    </Button>
                    <Button type="button" variant="contained" onClick={handleSignUp}>
                        Sign Up
                    </Button>
                    </div>
                </Box>
            </Paper>
            <div> 
                    {isShowAlert && <Alert
                        severity={alertSeverity}
                        onClose={() => setShowAlert(false)}
                        sx={{
                            position: "fixed",
                            top: 16,
                            right: 16,
                            zIndex: 9999,
                            minWidth: "250px"
                        }}
                    >
                       {alertMessage}
                    </Alert>}
                </div>
        </div>
    )
}