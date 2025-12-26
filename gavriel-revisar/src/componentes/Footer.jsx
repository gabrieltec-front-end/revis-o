

import { Link } from "react-router-dom";

import "./Footer.css"

//ASSETS
import Dnc from "../assets/dnc-logo 2.svg"
import Face from "../assets/facebook.svg"
import Tw from  "../assets/twiter.svg"
import Linkedin from "../assets/linkedin.svg"
import Instagran from "../assets/instagran.svg"
import Brazil from "../assets/brazil.svg"
import Usa from "../assets/usa.svg"
import { useContext } from "react";

//CONTEXT
import { AppContext } from "../contexts/AppContexts";

function Footer(){
 const appContex=useContext(AppContext)

 const changeLanguage=(country)=>{
    appContex.setLanguage(country)
 }
    return(
        <footer>
            <div className="container display-flex jc-space-betwenn">
                <div className="esquerda">
                    <Link to={"/"}>
                    <img src={Dnc}></img>
                    </Link>

                    <div>
                        <p>
                           {appContex.languages[appContex.language].general.footerLogoText}
                        </p>
                    </div>

                    <div className="midias ">
                        <ul className="display-flex">
                            <li> <a href="" target="_blank">
                                 <img src={Face}></img>
                                 </a>
                                 </li>

                                  <li> <a href="" target="_blank">
                                 <img src={Tw}></img>
                                 </a>
                                 </li>

                                  <li> <a href="" target="_blank">
                                 <img src={Linkedin}></img>
                                 </a>
                                 </li>

                                  <li> <a href="" target="_blank">
                                 <img src={Instagran}></img>
                                 </a>
                                 </li>
                        </ul>

                    </div>
                    

                </div>

                <div className="conteudo-direita display-flex">
                    <div className="meio">
                    <h3>Pages</h3>
                    <ul>
                        <li> <Link to="/">{appContex.languages[appContex.language].menu.home}</Link></li>

                        <li> <Link to="/About">{appContex.languages[appContex.language].menu.about}</Link></li>
                        <li> <Link to="/Projects">{appContex.languages[appContex.language].menu.projects}</Link></li>
                        <li> <Link to="/Contact">{appContex.languages[appContex.language].menu.contact}</Link></li>
                    </ul>

                </div>


                <div className="direita">
                    <h3>Contact</h3>
                    <p>R. Justino Cobra, 61 – Vila Ema | São José dos Campos – SP | CEP 12243-030 </p>

                    <p>suporte@escoladnc.com.br</p>

                    <p>(19) 99187-4342</p>

                </div>

                </div>
                

            </div>
            <div className=" push container display-flex jc-space-betwenn">
                <p>Copyright © DNC - 2024</p>
                <div className="languages display-flex jc-space-betwenn">
                    <button onClick={   ()=>  {changeLanguage('br')}   } >
                         <img className="brasil" src={Brazil}></img>
                    </button>
                    <button onClick={()=>{changeLanguage('en')}}>
                         <img className="usa" src={Usa}></img>
                    </button>
                   
                   
                </div>

            </div>
        </footer>
    )
}

export default Footer