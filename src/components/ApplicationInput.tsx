import type React from "react";

export function ApplicationInput({label,onChange,placeholder}:{label:string,onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void,placeholder:string}){
    return <div>
        <div className="pl-4 pt-2 text-sm">
                {label}
        </div>
            <div className="pl-4 pt-2 pr-4">
                <input onChange={onChange} className="border-gray-300 w-full  border rounded-md p-1.5" type="text" name= "" placeholder={placeholder}/>
            </div>
    </div>
}

/*
(e)=>{
    setMoney(parseInt(e.target.value));
}
*/

