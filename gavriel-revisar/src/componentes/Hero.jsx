
import { useContext } from "react"
import Button from "./button"
import "./Hero.css"
import { AppContext } from "../contexts/AppContexts"


function Hero(){
    const appContext=useContext(AppContext)
    return(

        <div className="container">

            <div className="back">

            <div className="text-hero">
                <h1>
                    {appContext.languages[appContext.language].hero.title}
                </h1>

                <p>
                   {appContext.languages[appContext.language].hero.subtitle}
                </p>

                <Button buttonstyle={"secondary"} arrow>Get Started </Button>


                
            </div>
            </div>

        </div>
    )
}

export default Hero