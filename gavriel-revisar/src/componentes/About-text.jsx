

import { useContext } from "react"
import "./About-text.css"
import { AppContext } from "../contexts/AppContexts"
function AboutText(){
    const appContext=useContext(AppContext)

    return(
        <div className="container">
            <div className="display-flex jc-space-betwenn text"> 
            <div className="titulo-text">
                <h1>
                  {appContext.languages[appContext.language].about.title}
                </h1>

            </div>
            <div className="paragrafo-text">
                <p className="azul"> {appContext.languages[appContext.language].about.p1}</p>
                <p>
                    {appContext.languages[appContext.language].about.p2}
                </p>

                <p>
                 {appContext.languages[appContext.language].about.p3}
                </p>

            </div>
             </div>

        </div>
    )
}

export default AboutText