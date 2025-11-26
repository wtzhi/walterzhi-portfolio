import { useEffect, useState } from "react"

export const Loading = ({isCompleted}) =>{
    const [text, setText] = useState("");
    const fullText = "Hi there, Welcome to Walter's Portfolio";

    useEffect(()=>{
        let index = 0;
        const interval = setInterval(()=>{
           setText(fullText.substring(0,index));
           index++;
           if(index>fullText.length){
            clearInterval(interval);
            setTimeout(()=>{
                isCompleted()
            },1000)
           }
        }, 100);
        return () => clearInterval(interval)
    },[isCompleted])
    return(
    <div className= "fixed inset-0 z-50 bg-black text-grey-100 flex flex-col items-center justify-center">
        <div className = "mb-4 text-4xl font-mono font-bold justify-center text-center">
            {text}<span className = "animate-blink ml-1"> | </span>
        </div>
        <div className= "w-[200px] h-[2px] bg-grey-800 rounded relative overflow-hidden">
            <div className= "w-[40%] h-full bg-cyan-400 shadow-[0_0_15px_#63e5ff] animate-loading-bar">
               
            </div>
        </div>
    </div>)
}