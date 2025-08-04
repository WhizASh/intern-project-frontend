import { useNavigate } from "react-router-dom"

export function ButtonWarning({label,link}:{label:string,link:string}){
    const navigate = useNavigate()
    return <div>
        <p onClick={()=>{
            navigate(link)
        }} className="text-center pt-4 font-medium text-sm cursor-pointer">{label}</p>
    </div>
}