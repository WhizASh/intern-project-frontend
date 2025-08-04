import { LabeledButton } from "./LabeledButton";

export function User({avatar_url,name,onclick,type}:{avatar_url?:string,name?:string,onclick?:any,type:"Intern"|"Volunteer"}){
    return <>
        <div className="flex p-2  justify-between">
            <div className="flex">
                <div className="min-h-12 min-w-12 rounded-md ">
                    <img src={avatar_url?avatar_url:"https://pc.net/img/terms/avatar.svg"} alt="avatar" width={"48px"} height={"48px"}/>
                </div>
                <div className="p-2">
                    <h1 className="text-xl font-medium">{name?name:"User"}</h1>
                </div>
            </div>
            <div className="flex">
                <LabeledButton onclick={onclick} label={type} />
            </div>
        </div>
    </>
}