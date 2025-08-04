export function LabeledButton({label,onclick}:{label:string,onclick?:any}){
    return <div>
        <div className="">
            <button onClick={onclick} className=" min-w-58 rounded-md p-2  text-white bg-gray-950 hover:cursor-pointer">{label}</button>
        </div>
    </div>
}