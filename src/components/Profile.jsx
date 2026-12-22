import { Alert, Box, Button, MenuItem, Paper, Select, TextField } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from 'react';
import { useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants"
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const user = useSelector((store) => store.user);

    const [firstName, setFirstName] = useState(user ? user.user.firstName : '');
    const [lastName, setLastName] = useState(user ? user.user.lastName : '');
    const [age, setAge] = useState(user ? user.user.age : '');
    const [gender, setGender] = useState(user ? user?.user?.gender : "Female");
    const [photoUrl, setPhotoUrl] = useState(user ? user.user.photoUrl : '');
    const [skills, setSkills] = useState(user ? user.user.skills : '');
    const [about, setAbout] = useState(user ? user.user.about : '');

    const [isShowAlert, setIsShowAlert] = useState(false);

    const navigate = useNavigate();

    const handlefirstNameChange = (event) => {
        setFirstName(event.target.value);
    }
    const handlelastNameChange = (event) => {
        setLastName(event.target.value);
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
    const handleEdit = async () => {
        try {
            const data = {
                "firstName": firstName,
                "lastName": lastName,
                "age": age,
                "gender": gender,
                "photoUrl": photoUrl,
                "skills": skills,
                "about": about
            }
            console.log(firstName, lastName, age, gender, photoUrl, skills, about);
            const res = await axios.patch(BASE_URL + "/profile/edit", data, { withCredentials: true });
            if (res.status === 200) {
                setIsShowAlert(true);
                navigate("/user/feed");
            }
        } catch (err) {
            console.log(err.message)
        }
    }
    useEffect(()=>{
        if(isShowAlert){
            const alertTimer = setTimeout(()=>{
                setIsShowAlert(false);
            },3000)
            return () => clearTimeout(alertTimer);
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
                            label="lastName"
                            type="text"
                            value={lastName}
                            onChange={handlelastNameChange}
                            fullWidth
                            required
                        />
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
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={gender ?? "Female"}
                            label="Gender"
                            onChange={handleGenderChange}
                        >
                            <MenuItem value="Male">Male</MenuItem>
                            <MenuItem value="Female">Female</MenuItem>
                            <MenuItem value="Other">Other</MenuItem>
                        </Select>
                        <TextField
                            label="skills"
                            type="text"
                            value={skills}
                            onChange={handleSkillsChange}
                            fullWidth
                            required
                        />
                        <TextField
                            label="About"
                            type="text"
                            value={about}
                            onChange={handleAboutChange}
                            fullWidth
                            required
                        />

                        <TextField
                            label="Photo URL"
                            type="text"
                            value={photoUrl}
                            onChange={handlePhotoUrlChange}
                            fullWidth
                            required
                        />

                        <Button type="button" variant="contained" onClick={handleEdit}>
                            Edit
                        </Button>
                    </Box>
                </Paper>
                <div>
                    {isShowAlert && <Alert
                        severity="success"
                        onClose={() => setShowAlert(false)}
                        sx={{
                            position: "fixed",
                            top: 16,
                            right: 16,
                            zIndex: 9999,
                            minWidth: "250px"
                        }}
                    >
                        Profile Update successful!
                    </Alert>}
                </div>
            </div>
    )
}