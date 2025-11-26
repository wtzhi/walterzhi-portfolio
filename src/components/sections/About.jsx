import { useState } from "react"

export const About = () => {
    const skills = ["React","Javascript","Typescript","MUI","TailwindCSS","Gitlab","Jira"]
    return (<section id="about" className="min-h-screen flex items-center justify-center py-20">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl text-center font-bold mb-8 bg-gradient-to-br from-cyan-600 to-white bg-clip-text text-transparent">About Me</h2>
                    <div className="rounded-xl p-10 border-white/10 border hover:-translate-y-0.5 transition-all">
                        <p className="text-gray-300 mb-6">
                            I completed a thesis on developing innovative Natural Language Processing methods for fact understanding, advancing the state-of-the-art in machine learning. My hands-on experience includes working as a Junior Developer Intern at DOTDOT Studio, where I contributed to the agile development of an educational web application. Additionally, I have expertise in web app development, having completed capstone projects involving JavaScript and TypeScript.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="rounded-xl p-6 ">
                            <h3 className="text-xl text-center font-bold mb-4 text-cyan-500">Skills</h3>
                            <div className="flex flex-wrap gap-2 items-center justify-center">
                                {skills.map((tech,key)=>(
                                    <span key={key} className="bg-cyan-500/10 text-cyan-500 py-1 px-3 rounded-full text-md hover:bg-cyan-500/20 hover:shadow-[0_2px_8px_rgba(0,172,193,0.2)] hover:-translate-y-1 transition-all transition">
                                        {tech}
                                    </span>)
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="rounded-xl p-6 border-white/10 border hover:-translate-y-0.5 transition-all text-center">
                                <h3 className="text-xl font-bold mb-4 text-cyan-500">Education</h3>
                                <ul>
                                    <li>
                                        <strong>Bachelor of Science (Honours) majored in Computer Science and Statistics</strong>-(03/2019 – 11/2022)
                                    </li>
                                </ul>
                        </div> 
                        <div className="rounded-xl p-6 border-white/10 border hover:-translate-y-0.5 transition-all text-center">
                                <h3 className="text-xl font-bold mb-4 text-cyan-500">Work Experiences</h3>
                                 <ul>
                                    <li>
                                        <strong>Internship – Junior developer at DOTDOT Studio</strong>-(01/2022 – 04/2022)
                                        <p className="text-gray-300">Agile development of an educational web application – “The hunt for Dark Matter” with TypeScript, ReactJS</p>
                                    </li>
                                </ul>
                        </div>      
                    </div>
                </div>
    </section>)
}