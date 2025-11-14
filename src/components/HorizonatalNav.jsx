import {IoLogoYoutube, IoNotifications} from "react-icons/io5"
import {ImYoutube2} from "react-icons/im"
import SearchBar from "./SearchBar"

export default function HorizontalNav(){
    return(
        <div id="horizontal-nav"  className="flex justify-between fixed top-0 left-0 right-0 bg-slate-50">
            <div id="logo-heading" className="flex items-center gap-1 px-5">
                <IoLogoYoutube size={35} color="red" />
                <ImYoutube2  size={60}/>
            </div>
            <div className="w-full flex items-center justify-around">
                <SearchBar />
                <div className="flex justify-center gap-5 items-center w-40 h-8">
                    <button className="text-white bg-slate-500 rounded-xl w-25 h-8 text-al flex items-center justify-center">+ Create</button>
                    <button><IoNotifications size={40}/></button>
                </div>
            </div>
        </div>
    )
}