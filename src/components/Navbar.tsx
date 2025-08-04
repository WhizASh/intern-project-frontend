
import { useNavigate } from "react-router-dom";
import { LabeledButton } from "./LabeledButton";

export function Navbar({firstname}:{firstname?:string}){

  const navigate = useNavigate()

    return <div className='border-2 w-full h-16 bg-black flex justify-between p-4'>
        <div className='text-white'>
            Intern Form
        </div>
        <div className='text-white'>
          {firstname?
          <div className="flex">
            <div>{`Hello, ${firstname}`}</div>
            <div><LabeledButton label="Logout" onclick={()=>{
              localStorage.removeItem("Authorization")
              navigate(0)
              }}/></div>
            
          </div>
            :<div className="">
            <LabeledButton label="Signin" onclick={()=>navigate("/admin/signin")}/>
            </div>}
        </div>
      </div>
}