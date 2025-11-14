import VerticalNav from "./VericalNav"
import HorizontalNav from "./HorizonatalNav"
import CollapsedNav from "./CollasedNav"
import {useEffect, useState} from "react"
export default function NavBar(){
    const [collapsed, setCollapsed] = useState(false)
    const [expandHam, setExpandHam] = useState(false)
    useEffect(() => {
        const seacrBtn = document.getElementById("searchBtn")
        const brdRadius = window.getComputedStyle(seacrBtn)
        console.log(brdRadius.borderRadius)
        console.log(window.innerWidth)
        let screenSize = window.innerWidth;
        if(brdRadius.borderRadius.includes("40px")){
            setCollapsed(true)
        }else{
            setCollapsed(false)
        }
        function handelResize(){
            const seacrBtn = document.getElementById("searchBtn")
        const brdRadius = window.getComputedStyle(seacrBtn)
        console.log(brdRadius.borderRadius)
            console.log(window.innerWidth)
            let screenSize = window.innerWidth;
            if(brdRadius.borderRadius.includes("40px")){
                setCollapsed(true)
            }else{
                setCollapsed(false)
            }
        }

        window.addEventListener("resize", handelResize)

        return () => {
            window.removeEventListener("resize", handelResize)
        }
    },[])
    return(
        <nav>
            {collapsed ? <CollapsedNav expandHambuMenu={setExpandHam}/> : <HorizontalNav />}
            {(!collapsed || expandHam) ? <VerticalNav/>: null}
        </nav>
    )
}