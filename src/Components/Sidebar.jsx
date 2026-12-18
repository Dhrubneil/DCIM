import React from 'react'
import { GoPencil } from 'react-icons/go'
import { HiOutlineSquaresPlus } from 'react-icons/hi2'
import { HiOutlineDocumentReport } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineDoubleArrow } from "react-icons/md";
import { MdOutlineEventRepeat } from "react-icons/md";
import { HiOutlineCog } from "react-icons/hi";
import { GrServers } from "react-icons/gr";
const Sidebar = () => {
    const [toogleSidebar, setToogleSidebar] = React.useState(false)
    
const [toogleNewTask, setToogleNewTask] = React.useState(false)
const handleToogleNewTask = () => {
    setToogleNewTask(!toogleNewTask)
}
    return (
        <>
            {

                <div className={`h-screen ${toogleSidebar ? 'w-50' : 'w-16'} flex flex-col p-4 gap-5 transition-all`}>
                    <div className="flex gap-2 font-semibold text-white hover:text-cyan-600 mt-4 hover:cursor-pointer">

                        {toogleSidebar && 
                        
                        <p className="text-xs">DC Inventory Management System
                        </p>}
                        
                        <button className={`${toogleSidebar ? 'rotate-y-180 w-full self-center text-cyan-500 hover:text-gray-300 border-b border-gray-600 pb-2 hover:cursor-pointer' : 'self-center text-cyan-500 hover:text-gray-300 border-b border-gray-600 pb-2 hover:cursor-pointer'}`} onClick={() => setToogleSidebar(!toogleSidebar)}>
                            
                            <MdOutlineDoubleArrow size={24} />
                        </button>
                    </div>
                    <button className="flex gap-4 font-semibold text-white hover:text-cyan-600 mt-4 hover:cursor-pointer">
                        <GoPencil size={24} className="z-10 fixed"/> <span className={` ${toogleSidebar ? 'text-start min-w-30.5 block translate-x-10  transition-all' : 'text-start min-w-30.5 -translate-x-100 block transition-all'}`}>Edit Task</span>
                    </button>

                    
                    <button className="flex gap-4 font-semibold text-white hover:text-cyan-600 mt-4 hover:cursor-pointer" onClick={() => setToogleNewTask(!toogleNewTask)}>
                        <HiOutlineSquaresPlus size={24} className="z-10 fixed"/> <span className={` ${toogleSidebar ? 'text-start min-w-30.5 block translate-x-10  transition-all' : 'text-start min-w-30.5 -translate-x-100 block transition-all'}`} >
                            New Task
                        </span>
                    </button>
                    <button className="flex gap-4 font-semibold text-white hover:text-cyan-600 mt-4 hover:cursor-pointer">
                        <HiOutlineDocumentReport size={24} className="z-10 fixed"/> <span className={` ${toogleSidebar ? 'text-start min-w-30.5 block translate-x-10  transition-all' : 'text-start min-w-30.5 -translate-x-100 block transition-all'}`}>View Reports</span>
                    </button>
                    <button className="flex gap-4 font-semibold text-white hover:text-cyan-600 mt-4 hover:cursor-pointer">
                        <MdOutlineEventRepeat size={24} className="z-10 fixed"/> <span className={` ${toogleSidebar ? 'text-start min-w-30.5 block translate-x-10  transition-all' : 'text-start min-w-30.5 -translate-x-100 block transition-all'}`}>Events</span>
                    </button>
                    <button className={`${toogleSidebar ? "flex w-full border-t border-gray-600 mt-auto font-semibold text-white hover:text-cyan-600 pt-2" : "flex w-full place-items-center border-t border-gray-600 mt-auto gap-4 font-semibold text-white hover:text-cyan-600 hover:cursor-pointer pt-2"}`}>
                        <HiOutlineCog size={24} className="ml-1 self-center z-10 fixed"/> <span className={` ${toogleSidebar ? 'text-start min-w-30.5 block translate-x-10  transition-all' : ' text-start min-w-30.5 -translate-x-100 block transition-all'}`}>Settings</span>
                    </button>
                </div>

            }
        </>

    )
}

export default Sidebar