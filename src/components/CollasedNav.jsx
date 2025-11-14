import {IoArrowBackCircle} from "react-icons/io5"
import {FaSearch} from "react-icons/fa"
import {useState} from "react"
import {IoLogoYoutube, IoNotifications} from "react-icons/io5"
import {ImYoutube2} from "react-icons/im"
import {GiHamburgerMenu} from "react-icons/gi"


export default function CollapsedNav({expandHambuMenu}){
    const [expand, setExpand] = useState(false)

    function CollapsedSearchBar(){
        return(
            <>
                <div id="logo-heading" className="flex items-center gap-1 sm:px-5 px-2">
                    <button onClick={() => expandHambuMenu(prev => !prev)} className="px-4"><GiHamburgerMenu size={25} /></button>
                    <IoLogoYoutube size={35} color="red" />
                    <ImYoutube2  size={60}/>
                </div>
                <div className="w-full flex items-center justify-center gap-24">
                    <div className="flex h-8">
                        <button id="searchBtn" onClick={() => setExpand(prev => !prev)} className="bg-slate-500 w-8 h-8 flex justify-center items-center max-sm:rounded-4xl sm:rounded-r-xl"><FaSearch /></button>
                    </div>
                    <div className="flex justify-center gap-5 items-center w-40 h-8">
                        <button className="text-white bg-slate-500 rounded-xl w-25 h-8 text-al flex items-center justify-center">+ Create</button>
                        <button><IoNotifications size={40}/></button>
                    </div>
                </div>
            </>
        )
    }

    function ExpandSearchBar(){
        return(
            <>
                <button onClick={() => setExpand(prev => !prev)}><IoArrowBackCircle size={50} /></button>
                <div className="flex h-8">
                    <input type="text" className="box-border border-slate-400 border px-4 sm:w-120 rounded-l-xl h-8"/>
                    <button id="searchBtn" className="bg-slate-500 w-8 h-8 flex justify-center items-center rounded-r-xl"><FaSearch /></button>
                </div>
            </>
        )
    }
        
    return(
        <div className="flex justify-around fixed top-0 left-0 right-0 bg-slate-50">
            {expand ? <ExpandSearchBar /> : <CollapsedSearchBar />}
        </div>
    )
}