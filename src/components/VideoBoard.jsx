import VideoCard from "./VideoCard"

const videoList = Array.from({length:25}, (v, i) => ({
    "name":`Video ${i}`,
    "likes": Math.floor(Math.random()*500),
    "time": `${Math.floor(Math.random() * 12)} hours`
}))
export default function VideoBoard(){
    return(
        <div className="grid grid-cols-3 justify-self-center gap-5 mt-10">
            {videoList.map(ele => <VideoCard vobject={ele}/>)}
        </div>
    )
}