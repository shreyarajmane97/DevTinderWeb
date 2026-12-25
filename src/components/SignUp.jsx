import { Alert, Paper, Button, TextField, Box, Select, MenuItem } from "@mui/material"
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import api from "../utils/axios";

const SignUp = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [gender, setGender] = useState("");
    const [age, setAge] = useState(18);
    const [emailId, setEmailId] = useState("");
    const [photoUrl, setPhotoUrl] = useState("");
    const [password, setPassword] = useState("");
    const [skills, setSkills] = useState([]);
    const [about, setAbout] = useState("");
    const [isShowAlert,setIsShowAlert] = useState(false);
    const [alertMessage,setAlertMessage] = useState("");
    const [alertSeverity,setAlertSeverity] = useState("");

    const navigate = useNavigate();

    const handlefirstNameChange = (event) => {
        setFirstName(event.target.value);
    }
    const handlelastNameChange = (event) => {
        setLastName(event.target.value);
    }
    const handleEmailIdChange = (event) => {
        setEmailId(event.target.value);
    }
    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
    }
    const handleAgeChange = (event) => {
        setAge(event.target.value);
    }
    const handleAboutChange = (event) => {
        setAbout(event.target.value);
    }
    const handleSkillsChange = (event) => {
        setSkills(event.target.value);
    }
    const handlePhotoUrlChange = (event) => {
        setPhotoUrl(event.target.value);
    }
    const handleGenderChange = (event) => {
        setGender(event.target.value);
    }
    const handleSignUp = async() => {
        const user={"firstName":firstName,"lastName":lastName,"age":age,"gender":gender,
            "emailId":emailId,"password":password,"skills":skills,"photoUrl":photoUrl,"about":about}
        try{
            const res = await api.post("/signup",user);
            if(res.status === 200){
                setAlertSeverity("success");
                setAlertMessage("User Created Successfully!")
                setIsShowAlert(true);
                navigate("/")
            }
        }catch(err){
            setAlertSeverity("error");
            setAlertMessage(err?.response?.data?.message);
            setIsShowAlert(true);
        }
    }
    useEffect(()=>{
        if(isShowAlert){
            const alertTimer = setTimeout(()=>{
                setIsShowAlert(false);
            },3000);
            return  () =>{clearTimeout(alertTimer)}
        }
    },[isShowAlert])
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
                        label="First Name"
                        type="text"
                        value={firstName}
                        onChange={handlefirstNameChange}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Last Name"
                        type="text"
                        value={lastName}
                        onChange={handlelastNameChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Email ID"
                        type="email"
                        value={emailId}
                        onChange={handleEmailIdChange}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={handlePasswordChange}
                        fullWidth
                        required
                       />
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={gender ?? ""}
                        label="Gender"
                        onChange={handleGenderChange}
                    >
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                    </Select>
                    <TextField
                        label="Age"
                        type="number"
                        value={age}
                        slotProps={{
                            htmlInput: {
                                min: 18,
                                max: 100
                            }
                        }}
                        onChange={handleAgeChange}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Skills"
                        type="text"
                        value={skills}
                        onChange={handleSkillsChange}
                        fullWidth
                    />
                    <TextField
                        label="About"
                        type="text"
                        value={about}
                        onChange={handleAboutChange}
                        fullWidth
                    />
                    <TextField
                        label="Photo URL"
                        type="text"
                        value={photoUrl}
                        onChange={handlePhotoUrlChange}
                        fullWidth
                    />

                    <div>
                        <Button type="button" variant="contained" onClick={()=> navigate("/login")}>
                           Back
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
export default SignUp; 