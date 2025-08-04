import { useNavigate } from "react-router-dom";
import { ButtonWarning } from "./ButtonWarning";
import { Description } from "./Description";
import { LabeledButton } from "./LabeledButton";
import { LabeledInput } from "./LabeledInput";
import SpotlightCard from "./SpotlightCard";
import { Title } from "./Title";

export function Error(){

    const navigate = useNavigate()
    return <div>
        <div className="">

        <SpotlightCard className="custom-spotlight-card text-white h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
        
        <div className="flex text-2xl mt-10">
            <Description desc="Users"/>
        </div>
        
        <Title label="Error Not logged in Please Sign in AS admin "/>
        <ButtonWarning label="Continue to Signin" link="/admin/signin"/>
        <LabeledButton label="Signin" onclick={()=>navigate("/admin/signin")}/>
        

        </SpotlightCard>
    </div>
    </div>
}