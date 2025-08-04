import SpotlightCard from "../components/SpotlightCard";
import { Title } from "../components/Title";
import { useState } from "react";
import axios from "axios";
import { ApplicationInput } from "../components/ApplicationInput";
import { ApplicationDropdown } from "../components/ApplicationDropdown";
import { toast, ToastContainer } from "react-toastify";


export  function Send(){
    const [firstname,setFirstname] = useState("");
    const [lastname,setLastname] = useState("");
    const [type,setType] = useState("");

    console.log(import.meta.env.VITE_BACKEND_URL)
    
    
    return <div className="">
        <SpotlightCard className="custom-spotlight-card flex justify-center items-center rounded-xl h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
            <ToastContainer />
        <div className="min-w-96 rounded-xl  border-4 bg-white">
            <div className="text-center p-4">
                <Title label="Send Money"/>
            </div>
                <div className="flex p-2  justify-between">
                <div className="flex">
                    <div className="min-h-12 min-w-12 rounded-md ">
                        <img src="https://pc.net/img/terms/avatar.svg" alt="avatar" width={"48px"} height={"48px"}/>
                    </div>
                    <div className="p-2">
                        <h1 className="text-xl font-medium">{"Hello"}</h1>
                    </div>
                </div>
                </div>
            
            <ApplicationInput label={"Firstname"} onChange={(e)=>{setFirstname(e.target.value)}} placeholder="Enter firstname"/>
            <ApplicationInput label={"Lastname"} onChange={(e)=>{setLastname(e.target.value)}} placeholder="Enter lastname"/>
            <ApplicationDropdown onChange={(e) =>{setType(e.target.value)}} />
            <div className="flex  items-center mb-2 ml-4 mr-4">
                <button onClick={async ()=>{
                    let res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/form/add`,{
                        firstname,
                        lastname,
                        type
                    },{
                        validateStatus: function (status) {
                        return true; // Accept all HTTP status codes as "valid"
                    }
                    })
                    if(res){
                        toast("Application sent successfully")
                    }
                    else{ 
                        console.log(res)
                        toast(`error ${res}`)
                        
                    }
                }} className=" w-full rounded-md p-2  text-white bg-gray-950 mt-4">{"Send"}</button>
            </div>
        </div>
        </SpotlightCard>
    </div>  
}