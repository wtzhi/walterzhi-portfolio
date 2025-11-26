import Cursor from "../cursor"
export const Project = () =>{
    
    return(
        <section id="projects" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl text-center font-bold mb-8 bg-gradient-to-br from-cyan-600 to-white bg-clip-text text-transparent">Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-xl text-center font-bold mb-4 text-cyan-500">
                            The hunt for Dark Matter
                        </h3>
                        <p className="text-gray-300">I contributed to the development of an educational web app named "THE HUNT FOR DARK MATTER." My responsibilities included creating reusable and interactive components, designing and styling various project elements, and implementing analytics functionalities. TypeScript and ReactJS were the primary technologies I used, supplemented by UI libraries like Material UI.</p>
                        <a href="https://dotdot.studio/project/the-hunt-for-dark-matter/" target="_blank" className="text-cyan-500 hover:text-cyan-200 hover:-translate-y-0.5 transition-colors">
                            dotdot.studio/project/the-hunt-for-dark-matter/
                        </a>
                        <div className="flex flex-wrap gap-2 items-center justify-center my-10">
                            {["React","Typescript","MUI","Gitlab","Jira"].map((tech,key)=>(
                                    <span key={key} className="bg-cyan-500/10 text-cyan-500 py-1 px-3 rounded-full text-md hover:bg-cyan-500/20 hover:shadow-[0_2px_8px_rgba(0,172,193,0.2)] hover:-translate-y-1 transition-all transition">
                                        {tech}
                                    </span>)
                                )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    ) 
}