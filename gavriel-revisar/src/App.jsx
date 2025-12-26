import {BrowserRouter as Router,Route,Routes,Link} from "react-router-dom"

//Hooks
import { useContext } from "react"

//PAGE
import Home from "./page/Home"
import About from "./page/About"
import Project from "./page/Project"
import Contact from './page/Contact'
import ScrollTop from "./utils/scrollTop"
import { useEffect } from "react"

import Loading from "./componentes/Loading"


//CONTEXT
import { AppContext } from "./contexts/AppContexts"

function App() {
  const appContex=useContext(AppContext)

  if(appContex.loading){
  return <Loading/>
  }

  return (
    <>
    <Router>
      <ScrollTop/>
      <Routes>
        <Route path="/" element={< Home/>}></Route>
        <Route path="/About" element={< About/>}></Route>
        <Route path="/Projects" element={< Project/>}></Route>
        <Route path="/contact" element={< Contact/>}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App