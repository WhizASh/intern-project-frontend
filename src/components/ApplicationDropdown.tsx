import type React from "react";

export function ApplicationDropdown({onChange}:{onChange:(e:React.ChangeEvent<HTMLSelectElement>)=>void}){
    return <div >
        <div className="pl-4 pt-2 text-sm">
                Type
        </div>
        <div className="pl-4 pt-2 pr-4">
            <select name="dropdown" id="" className="border-gray-300 w-full  border rounded-md p-1.5" onChange={onChange}>
                <option value={"Select Type"}>Select Type</option>
                <option value={"Intern"}>Intern</option>
                <option value={"Volunteer"}>Volunteer</option>
            </select>
        </div>
    </div>
}