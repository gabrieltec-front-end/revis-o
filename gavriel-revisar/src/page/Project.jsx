

//COMPONETES
import Header from "../componentes/Header"
import Banner from "../componentes/Banner"
import Footer from "../componentes/Footer"
import Projects from "../componentes/Projects"

function Project(){

    return (
        <div>
         <Header/>
         <Banner image="back-projects.jpg"  title="Projects"/>
         <Projects/>
         <Footer/>
        </div>
   
      
    )
}

export default Project