import './App.css';
import './index.css';
import { Loading } from './components/Loading';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { MobileDropDown } from './components/MobileDropDown';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Project } from './components/sections/Project';
import { Contact } from './components/sections/Contact';
import Cursor from './components/cursor';
function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpened, setMenuOpened] = useState(false);

  return (
    <>
      {!isLoaded && <Loading isCompleted={()=>setIsLoaded(true)}/>}
      <div className= {`min-h-screen transition-opacity duration-700 ${isLoaded? "opacity-100" : "opacity-0"} bg-black text-grey-100`}>
        <Cursor/>
        <Navbar menuOpened = {menuOpened} setMenuOpened = {setMenuOpened}/>
        <MobileDropDown menuOpened = {menuOpened} setMenuOpened = {setMenuOpened}/>
        <Home/>
        <About/>
        <Project/>
        <Contact/>
      </div>
    </>
  )
}

export default App
