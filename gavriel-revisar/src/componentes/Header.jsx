
//Hooks
import { useContext, useState } from "react";

//COMPONENTES E ASSETS
import Dnc from "../assets/dnc-logo 2.svg"
import { Link } from "react-router-dom";
import Button from "../componentes/button"

//CSS
import "../componentes/Header.css"
import { AppContext } from "../contexts/AppContexts";

function Header(){
  const appContext=useContext(AppContext)
  const [isOpen,setIsOpen]=useState(false)

    return(
      <header>
        <div className="container">
            <div className="page display-flex align-itens jc-space-betwenn ">
                <img src={Dnc}></img>
                <div className="mobile-menu" onClick={()=>{setIsOpen(!isOpen)}}>
                  <Button buttonstyle="secondary">Menu</Button>
                
                 
                </div>

                <nav className={`${isOpen ? 'open':""}`}>
                  <div className="mobile-menu" onClick={()=>{setIsOpen(!isOpen)}}>
                    <Button buttonstyle="outline">X</Button> 
                </div>
                    
                    <ul className="display-flex">
                       <li><Link to="/">{appContext.languages[appContext.language].menu.home}</Link></li>
                            <li><Link to="/about">{appContext.languages[appContext.language].menu.about}</Link></li>
                            <li><Link to="/projects">{appContext.languages[appContext.language].menu.projects}</Link></li>
                            <li><Link to="/contact">{appContext.languages[appContext.language].menu.contact}</Link></li>
                    </ul>
                </nav>

            </div>
        </div>
      </header>

    )
}


export default Header