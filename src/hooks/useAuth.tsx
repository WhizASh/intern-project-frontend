import {  useEffect, useState } from "react";
import axios from "axios";
 
export function useAuth(){

    const [isAuthenticated,setIsAuthenticated] = useState(false);
    const [user,setUser] = useState({})

    useEffect(()=>{
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/admin/user-detail`,{
      headers:{
        Authorization:localStorage.getItem("Authorization")
      }
    }).then((res)=>{
        console.log(res.data)
        setUser(res.data.user)
        if(res.data.isAuthenticated){
          setIsAuthenticated(true)
        }
    })
    console.log(localStorage.getItem("Authorization"))
  },[])

    return [user,isAuthenticated]
}