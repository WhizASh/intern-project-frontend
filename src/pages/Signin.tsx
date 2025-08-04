import { ButtonWarning } from "../components/ButtonWarning";
import { Description } from "../components/Description";
import { LabeledButton } from "../components/LabeledButton";
import { LabeledInput } from "../components/LabeledInput";
import { Title } from "../components/Title";
import SpotlightCard from "../components/SpotlightCard";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

export  function Signin(){

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    return <SpotlightCard className="custom-spotlight-card h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
        <div className=" flex justify-center items-center min-h-screen ">
        <div className="border flex items-center flex-col max-w-80 rounded-md p-6 bg-white">
            <ToastContainer />
            <Title label="Sign in" />
            <Description desc="Enter Your Credentials to access your Account" />
            <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setUsername(e.target.value);
        }} label="username" placeholder="JohnDoe123"/>
            <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setPassword(e.target.value);
        }} label="Password" placeholder=""/>
            <LabeledButton onclick={async ()=>{
                let response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/admin/signin`,{
                    username:username,
                    password:password,
                    firstname:"",
                    lastname:"",
                    isAdmin:true
                },{
                    validateStatus: function (status) {
                        return true; // Accept all HTTP status codes as "valid"
                    }
                })
                console.log(response)
                if(response.status==200){
                    localStorage.setItem("Authorization",`Bearer ${response.data.msg}`)
                    console.log(response.data)
                    navigate("/admin/dashboard")
                }
                else{
                    toast(response.data.msg)
                }
            }} label="Sign in"/>
            <ButtonWarning label="Don't have a Account ? Sign up" link="/admin/signup"/>
        </div>
        </div>
    </SpotlightCard>
}