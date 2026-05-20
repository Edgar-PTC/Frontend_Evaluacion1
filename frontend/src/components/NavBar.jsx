import { React, useState, useEffect } from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
    return(
        <div className="h-screen w-1/14 rounded-tr-3xl rounded-br-3xl flex flex-col items-center justify-between py-8" style={{backgroundColor: "var(--blue_2F26A7)"}}>
            <div className="flex w-full h-full flex-col items-center justify-start gap-8">
                <Link to="/home" className="flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" height="50px" width="50px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house-icon lucide-house"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>                
                </Link>
                <Link to="/foro" className="flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" height="50px" width="50px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>
                </Link>
            </div>
            <div className="flex w-full h-full flex-col items-center justify-end gap-8">
                <Link to="/home" className="flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="50px" height="50px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-out-icon lucide-log-out"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg>                
                </Link>
            </div>
        </div>
    )
}

export default NavBar;