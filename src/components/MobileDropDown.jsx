import { useEffect } from "react";
export const MobileDropDown = ({menuOpened, setMenuOpened}) =>{
    console.log({menuOpened})
    return (
        <div className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.9)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out
                        ${menuOpened 
                        ? "h-screen opacity-100 pointer-events-auto"
                        : "h-0 opacity-0 pointer-events-none"}`}>
            <button onClick = {()=> setMenuOpened(false)} className="absolute top-10 right-6 text-white text-3xl focus:outline-none cursor-pointer">
                &times;
            </button>

            <a href="#home" className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                ${menuOpened 
                    ? "opacity-100 translate-y-0"
                    :"opacity-0 translate-y-5"}`} onClick={()=>setMenuOpened(false)}>
                Home
            </a>

            <a href="#about" className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                ${menuOpened 
                    ? "opacity-100 translate-y-0"
                    :"opacity-0 translate-y-5"}`} onClick={()=>setMenuOpened(false)}>
                About
            </a>

            <a href="#projects" className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                ${menuOpened 
                    ? "opacity-100 translate-y-0"
                    :"opacity-0 translate-y-5"}`} onClick={()=>setMenuOpened(false)}>
                Projects
            </a>

            <a href="#contact" className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                ${menuOpened 
                    ? "opacity-100 translate-y-0"
                    :"opacity-0 translate-y-5"}`} onClick={()=>setMenuOpened(false)}>
                Contact
            </a>
        </div>

        
    )
}