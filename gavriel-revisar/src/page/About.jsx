
//Componentes
import Button from "../componentes/button"
import Header from "../componentes/Header"
import Footer from "../componentes/Footer"
import Banner from "../componentes/Banner"
import AboutText from "../componentes/About-text"

//PUBLIC
function About(){

    return(

     <div>
        <Header/>
        <Banner image="about-us.jpg"  title="About us"/>
        <AboutText/>
        <Footer/>
        
     </div>
    )
}

export default About