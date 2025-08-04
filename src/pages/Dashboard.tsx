import { useAuth } from "../hooks/useAuth";
import { MainDashboard } from "../components/MainDashboard";
import { Error } from "../components/Error";

export function Dashboard(){
    const [user,isAuthenticated] = useAuth();
    
    console.log(isAuthenticated,user)
    //@ts-ignore 
    // const balance = parseInt(user.balance);
    return <div>
        {isAuthenticated ? <MainDashboard fname="Admin"/> : <Error />}
    </div>
}