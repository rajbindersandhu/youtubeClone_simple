import {IoHomeSharp} from "react-icons/io5"
import {SiYoutubeshorts} from "react-icons/si"
import {IoMdDownload} from "react-icons/io"
import {MdSubscriptions, MdOutlineAccountCircle} from "react-icons/md"

const IconDataList = [
    {
        "iname": "Home",
        "icon":IoHomeSharp
    },
    {
        "iname": "Shorts",
        "icon": SiYoutubeshorts
    },
    {
        "iname": "Subscriptions",
        "icon" : MdSubscriptions
    },
    {
        "iname": "You",
        "icon": MdOutlineAccountCircle
    },
    {
        "iname": "Downloads",
        "icon": IoMdDownload
    }
]
function VNavIcon({CompIcon, iname}){
    return(
        <div className="flex flex-col items-center py-4">
            <CompIcon size={35}/>
            <p className="text-[12px] font-bold">{iname}</p>
        </div>
    )
}

export default function VerticalNav(){
    return(
        <div id="vertical-nav" className="float-left w-20 h-screen fixed left-0 top-15 bg-slate-50">
            {
                IconDataList.map(ele => <VNavIcon CompIcon={ele.icon} iname={ele.iname}/>)
            }
        </div>
    )
}