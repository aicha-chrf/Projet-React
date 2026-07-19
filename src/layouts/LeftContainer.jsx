import { useState } from "react"
import ShadowList from "./ShadowList/ShadowList"
import BoxPanel from "./BoxPanel/BoxPanel"



export default function LeftContainer () {
    const [tabs, setTabs] = useState (0)

    const tabsList = [
        {name: "Shadow", compenent : <ShadowList/> },
        {name: "BoxPanel", compenent : <BoxPanel/>  }
       
    ]
  return (
    <div className="relative mt-20 w-[600px] h-[550px] border rounded-b rounded-tr border-gray-300 shadow-xl bg-gray-50 md:mt-0">
    
    <div className="flex absolute -translate-y-full -left-[1px]"> 
  {/* -translate-y-full : le mettre en haut -100% de leur hauteur / donc le placer au dessus  */}
  {tabsList.map((tab, index)=>(
  //  la on plusieur ligne : donc faut ajouter return ou ajouter en dessus des ( ) au lieu des  {}
 <button 
  key={index}
  onClick={ () => setTabs (index)}
  className = "min-w-[125 px] py-2 px-3 mr-4 font-bold border-t border-x border-gray-300 bg-slate-50 hover:bg-slate-200 text-slate-700 rounded-t focus:outline-none focus:ring-2 ring-inset focus:ring-blue-300">
  
  {tab.name}
  </button>

))}
    </div>
    <div> 
    {tabsList[tabs].compenent}
    </div>
    </div>
  )
}
