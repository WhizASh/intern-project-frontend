import { useState } from "react";
import { ButtonWarning } from "../components/ButtonWarning";
import { Description } from "../components/Description";
import { LabeledButton } from "../components/LabeledButton";
import { LabeledInput } from "../components/LabeledInput";
import SpotlightCard from "../components/SpotlightCard";
import { Title } from "../components/Title";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup(){
    const [firstName,setFirstName] = useState("");
    const [lastName,setLastName] = useState("");
    const [username,setUserName] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    return <SpotlightCard className="custom-spotlight-card h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
    <div className="flex min-h-screen justify-center items-center">
        <div className="flex flex-col border justify-center items-center bg-white max-w-80 p-6 rounded-md">
        <Title label="Sign up"/>
        <Description desc="Enter Your Information to Create a new Account"/>
        <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setFirstName(e.target.value);
        }} label="First Name" placeholder="John"/>
        <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setLastName(e.target.value);
        }} label="Last Name" placeholder="Doe"/>
        <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setUserName(e.target.value);
        }} label="Username" placeholder="JohnDoe123"/>
        <LabeledInput onchange={(e:React.ChangeEvent<HTMLInputElement>)=>{
            setPassword(e.target.value);
        }} label="Password" placeholder=""/>
        <LabeledButton onclick={async ()=>{
            console.log(username,firstName,lastName,password)
            let response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/admin/signup`,{
                username:username,
                password:password,
                firstname:firstName,
                lastname:lastName,
                isAdmin:true
            })

            if(response){
                navigate("/signin");
            }
        }} label="Sign up"/>
        <ButtonWarning label="Already Have an Account ? Login" link="/admin/signin"/>
        </div>
    </div>
    </SpotlightCard>
}