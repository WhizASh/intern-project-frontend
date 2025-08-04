export function LabeledInput({label,placeholder,onchange}:{label:string,placeholder?:string,onchange?:any}){
    return <div className="flex flex-col m-2 w-full">
        <h4 className="font-semibold pb-2">{label}</h4>
        <input className="border-gray-300 min-w-58 border rounded-md p-1.5" type="text" name={label} placeholder={placeholder} onChange={onchange}/>
    </div>
}