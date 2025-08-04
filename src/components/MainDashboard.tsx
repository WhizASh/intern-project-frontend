import { useEffect, useState } from "react";
import { Description } from "./Description";
import { LabeledInput } from "./LabeledInput";
import { Navbar } from "./Navbar";
import SpotlightCard from "./SpotlightCard";
import { User } from "./User";
import axios from "axios";

export function MainDashboard({fname}:{fname:string}){

    const [users,setUsers] = useState([])
    useEffect(()=>{
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/form/applicants`,{
            headers:{
                Authorization:localStorage.getItem("Authorization")
            }
    }).then((res)=>{
        setUsers(res.data.applicants)
    })
    },[])


    return <div className="">

        <Navbar firstname={ 
            fname
            } />
        <SpotlightCard className="custom-spotlight-card text-white h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
        
        <div className="flex text-2xl mt-10">
            <Description desc="Users"/>
        </div>
        {/* not need to add axiox request in onchange we already do it in useEffect above we just add filter state in dependency array */}
        {/* <LabeledInput onchange={async (e:React.ChangeEvent<HTMLInputElement>)=>{
            let res = await axios.get(`http://localhost:3000/api/v1/form/application?filter=${e.target.value}`,{
                headers:{
                    Authorization:localStorage.getItem("token")
                }
            })

            setUsers(res.data.user)
        }} label="Search User"/> */}
        <LabeledInput onchange={()=>{}} label="Search User"/>
        
        {users.map((e:any)=> <User type={e.type} onclick={()=>{
            // @ts-ignore
            // navigate(`/send?id=${e._id}&name=${e.firstname}`);
        }} name={`${e.firstname} ${e.lastname}`}/>)}
        </SpotlightCard>
    </div>
}