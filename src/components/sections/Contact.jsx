import emailjs from "emailjs-com"
import { useState } from "react"

export const Contact = () =>{
    const [formData, setFormData] = useState({name: "",email: "", message: ""})

    const handleSubmit = (e) =>{
        e.preventDefault()
        emailjs.sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, e.target, import.meta.env.VITE_PUBLIC_KEY).then((res)=>{
            alert("Message sent!")
            setFormData({name:"", email:"",message:""})
        }).catch(()=>alert("Something went wrong! Try again later."))
    }
    return(
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
            <div className="px-4 w-160"> 
                <h2 className="text-3xl text-center font-bold mb-8 bg-gradient-to-br from-cyan-600 to-white bg-clip-text text-transparent">Contact Me Via Email</h2>
                <form className="space-y-6 justify-center items-center" onSubmit={handleSubmit}>
                    <div className="relative">
                        <input type="text" id="name" name="name" required value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"placeholder="Name here..."/> 
                    </div>
                    <div className="relative">
                        <input type="email" id="email" name="email" required value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})}className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"placeholder="Email here..."/>
                    </div>
                    <div className="relative">
                        <textarea type="email" id="email" name="email" required value={formData.message} rows = {6} onChange={(e)=>setFormData({...formData, message: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded px-5 py-3 transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"placeholder="Message here..."/> 
                    </div>
                    <div className="relative">
                        <button type = "submit" className="absolute left-100 w-50px bg-cyan-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(0,172,193,0.4)]">
                            Submit Message
                        </button>                    
                    </div>
                    
                </form>
                <div className="max-w-5xl mx-auto px-4">
                    
                    <div className="flex flex-wrap gap-2 items-center justify-center my-10">
                        <a href="https://www.linkedin.com/in/walter-zhi-585644208/" target="_blank" className="bg-black border border-white/50 text-cyan-500 py-1 px-3 rounded-full text-xl hover:shadow-[0_0_50px_rgba(0,172,193,0.6)] hover:-translate-y-1 transition-all transition cursor-pointer">
                            Linkedin
                        </a> 
                        <a href="https://github.com/wtzhi?tab=repositories" target="_blank" className="bg-black border border-white/50 text-cyan-500 py-1 px-3 rounded-full text-xl hover:shadow-[0_0_50px_rgba(0,172,193,0.6)] hover:-translate-y-1 transition-all transition cursor-pointer">
                            Github
                        </a>                
                    </div>
                </div>
            </div>
        </section>
    )
}