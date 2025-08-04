import { useNavigate } from "react-router-dom";
import { Description } from "../components/Description";
import { LabeledButton } from "../components/LabeledButton";
import SpotlightCard from "../components/SpotlightCard";
import { Title } from "../components/Title";
import { ButtonWarning } from "../components/ButtonWarning";

export function Landing(){

    const navigate = useNavigate()

    return <div >
        <SpotlightCard className="custom-spotlight-card text-white h-screen" spotlightColor="rgba(0, 229, 255, 0.2)">
            <div className="flex flex-col items-center p-20">
            <Title label="Welcome to Intern Form"/>
            <Description desc="Please Fill the Form"/>
            <LabeledButton label="Form" onclick={()=>{
                navigate("/application")
            }}/>
            <ButtonWarning label="Admin ? Plese Continue here" link="/admin/signin"/>
            </div>
        </SpotlightCard>
    </div>
}