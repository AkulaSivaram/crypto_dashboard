type Props={value:string,onChange:(v:string)=>void,placeholder?:string}
export default function SearchBar({value,onChange,placeholder='Search by name or symbol...'}:Props){
  return <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="w-full p-2 border rounded shadow-sm"/>
}
