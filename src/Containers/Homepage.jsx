import React from 'react'
import { motion } from "framer-motion";
import { GoPencil } from 'react-icons/go'
import { HiOutlineDocumentReport } from 'react-icons/hi'
import { HiOutlineCog, HiOutlineSquaresPlus } from 'react-icons/hi2'
import { MdOutlineDoubleArrow, MdOutlineEventRepeat } from 'react-icons/md'
import { GrServers } from "react-icons/gr";
import { GrServer } from "react-icons/gr";
import { LiaServerSolid } from "react-icons/lia";
import { GiServerRack } from "react-icons/gi";
import Zoomable from '../Components/Zoomable';
import RackContainer from './RackContainer';
const Homepage = () => {

    const [toggleSidebar, setToggleSidebar] = React.useState(false)


    return (
        <section className={`flex ${toggleSidebar ? 'flex-row ' : 'flex-col'} w-full h-full`}>

            <div className={`fixed bg-[#0f0f0f] z-10 p-2 flex border-box items-center ${toggleSidebar ? 'h-screen min-w-56 flex-col gap-4 items-start' : 'h-max w-full flex justify-between'}  border-t-0 border-2 border-gray-600 rounded-lg text-white font-bold transition-transform duration-300 ease-in-out`}>
                <div className={`flex flex-row items-center ${toggleSidebar ? 'border-b-3' : 'border-r-3'}  border-cyan-400`}>
                    {/* <button className='p-2 border-2 rounded border-cyan-400' onClick={()=> setToggleSidebar(!toggleSidebar)}><MdOutlineDoubleArrow size={24} /></button> */}
                    <button className={`self-center text-cyan-500 hover:text-gray-300 border-b border-gray-600 pb-2 hover:cursor-pointer  transition-transform duration-300 ease-in-out ${toggleSidebar ? 'rotate-y-180 translate-x-[calc(700%+1rem)]' : 'translate-x-0'}`} onClick={() => setToggleSidebar(!toggleSidebar)}>

                        <MdOutlineDoubleArrow size={24} />
                    </button>
                    {/* <MdOutlineDoubleArrow size={24} className='text-cyan-400' /> */}

                    <div className={`text-sm font-semibold p-4 pt-2 pb-2 flex-start transition-transform duration-300 ease-in-out ${toggleSidebar ? '-translate-x-[calc(10%+1rem)]' : 'translate-x-0'}`}>
                        <p>Data Center Inventory </p>
                        <p>Management System</p>
                    </div>
                </div>
                <div className={`p-2 flex ${toggleSidebar ? 'w-full flex-col h-screen' : 'flex gap-6'} transition-transform duration-300 ease-in-out`}>
                    <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                        <GrServers size={22} className="" />
                        <span className='text-start block transition-all text-xs'>
                            Data Center
                        </span>
                    </button>


                    <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                        <GrServer size={24} className="" />
                        <span className='text-start block transition-all text-xs' >
                            DR Site
                        </span>
                    </button>

                    {
                        toggleSidebar && (
                            <>

                                <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                                    <LiaServerSolid size={24} className="" />
                                    <span className='text-start block transition-all text-xs' >
                                        Servers
                                    </span>
                                </button>
                                <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                                    <GiServerRack size={22} className="" /> <span className='text-start block transition-all text-xs' >
                                        Racks
                                    </span>
                                </button>
                            </>
                        )
                    }

                    <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                        <HiOutlineDocumentReport size={24} className="" /> <span className='text-start block transition-all text-xs'>View Reports</span>
                    </button>
                    <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-4 gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                        <MdOutlineEventRepeat size={24} className="" /> <span className='text-start transition-all text-xs'>Events</span>
                    </button>
                    <button className={`flex items-center font-semibold text-white hover:text-cyan-600 ${toggleSidebar ? 'mb-2 mt-auto gap-4' : 'mb-0 gap-2'} hover:cursor-pointer`}>
                        <HiOutlineCog size={24} className="self-center" /> <span className='text-start block transition-all text-xs'>Settings</span>
                    </button>
                </div>
            </div>
            {/* <Zoomable /> */}
            <div className={`h-max ${toggleSidebar ? 'w-[calc(100%-14.25rem)] translate-x-57 translate-y-0' : 'translate-x-0 translate-y-20 ml-0'} transition-all duration-300 ease-in-out border-2 border-gray-600 rounded-lg p-2 pt-0 mt-1`}>

            <RackContainer ts={toggleSidebar}/>
            </div>

        </section>
    )
}

export default Homepage