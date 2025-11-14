import {ImVideoCamera} from "react-icons/im"
export default function VideoCard({vobject}){
    return (
        <div className="w-60 h-50 flex flex-col justify-center items-center">
            <ImVideoCamera  size={100}/>
            <p>{vobject.name}</p>
            <div className="flex gap-5">
                <p>{vobject.likes} likes</p>
                <p>{vobject.time}</p>
            </div>
        </div>
    )
}