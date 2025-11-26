import Cursor from "../cursor"
export const Home = () => {
    return <section id="home" className="min-h-screen flex items-center justify-center relative">
        <div className="text-center z-10 px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-br from-cyan-500 to-white bg-clip-text text-transparent leading-right">Hi, I'm Walter Zhi</h1>
            <p className="text-gray-300 text-base mb-8 max-w-lg mx-auto">
                I am a Computer Science and Statistics graduate with a 2:1 Honours degree from the University of Auckland. I am now actively seeking software development opportunities.
            </p>
            <div className="flex justify-center space-x-4">
                <a href="#projects" className="bg-cyan-500 text-gray-200 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(0,172,193,0.6)]">
                  View Projects  
                </a>
                <a href="#contact" className="bg-cyan-500 text-gray-200 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_50px_rgba(0,172,193,0.6)]">
                  Contact  
                </a>
            </div>
        </div>

        
    </section> 
}