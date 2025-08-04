import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { MainDashboard } from "../components/MainDashboard";
import { Error } from "../components/Error";

export function Dashboard(){
    const [user,isAuthenticated] = useAuth();
    const navigate = useNavigate();
    
    console.log(isAuthenticated)
    //@ts-ignore 
    // const balance = parseInt(user.balance);
    return <div>
        {isAuthenticated ? <MainDashboard fname="Admin"/> : <Error />}
    </div>
}