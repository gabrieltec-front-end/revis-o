
import "./Projects.css"
import Like from "../assets/like-filled.png"
import LikeOutline from "../assets/like.png"



//Source
import { getApiData } from "../sources/apiServices"
import { useEffect, useState } from "react"
import { useContext } from "react"
import { AppContext } from "../contexts/AppContexts"
import Button from "./button"


function Projects(){
    const appContext=useContext(AppContext)
    const [fevProjects,setFevProjects]=useState([])
const [projects,setProjects]=useState([])


const savedFevProjects=(id)=>{

    setFevProjects((prevFevProjects)=>{

        if(prevFevProjects.includes(id)){
            const filterArray=prevFevProjects.filter((projectId)=>projectId!==id)
            sessionStorage.setItem("favProject",JSON.stringify(filterArray))

            return prevFevProjects.filter((projectId)=>projectId!==id)
        }else{
            sessionStorage.setItem("favProject",JSON.stringify([...prevFevProjects,id]))
            return [...prevFevProjects,id]
        }
    })
}


useEffect(()=>{

    const fetchData=async()=>{
        try {
            const response= await getApiData("projects");
            setProjects(response)
            
        } catch (e) {
            setProjects([])
        }



    }
    fetchData()
},[])

useEffect(()=>{
    const savedFevProject=JSON.parse(sessionStorage.getItem("favProject"))
    if(savedFevProject){
        setFevProjects(savedFevProject)
    }
},[])
    return(

   
        <div className="container ">
            <div className="projects-container  ">
               <div className=" display-flex jc-center">
                <div className="titulo-project text-align-center ">

              
                    <h1>{appContext.languages[appContext.language].projects.title}</h1>
                    <p> {appContext.languages[appContext.language].projects.subtitle}</p>
                </div>
               </div>

                
                    <div className="grid">
                        {
                            projects ?
                            projects.map((project)=>(
                                <div className="grid-item" key={project.id}>
                                    <div className="image-grid"
                                     style={{backgroundImage: `url(${project.thumb})`}}>
                               

                        </div>
                               <div className="text-grid text-align-center">
                            <h3>{project.title}</h3>
                            <p>{project.subtitle}</p>

                            <button  onClick={()=>{savedFevProjects(project.id)}}>

                                <img src={fevProjects.includes(project.id)?Like:LikeOutline}></img>

                            </button>

                        </div>

                                </div>
                            )):null
                        }
                    </div>
                   



            </div>

        </div>

    )
}

export default Projects