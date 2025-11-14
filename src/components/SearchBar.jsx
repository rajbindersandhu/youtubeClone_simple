import {FaSearch} from "react-icons/fa"
export default function SearchBar(){
    return(
        <div className="flex h-8 w-[60%]">
            <input type="text" className="hidden sm:block md:box-border sm:border-slate-400 sm:border sm:w-full sm:px-4 sm:rounded-l-xl sm:h-8"/>
            <button id="searchBtn" className="bg-slate-500 w-8 h-8 flex justify-center items-center max-sm:rounded-4xl sm:rounded-r-xl"><FaSearch /></button>
        </div>
    )
}