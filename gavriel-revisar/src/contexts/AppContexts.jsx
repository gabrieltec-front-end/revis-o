import { createContext,useContext,Children,useEffect,useState } from "react";


import {getApiData} from "../sources/apiServices"




export const AppContext=createContext()

 export const AppProvider=({children})=>{
    const savedLanguage=localStorage.getItem("lang")
    const[language,setLanguage]= useState(savedLanguage??"br")
const [languages,setLanguages]= useState();

const [loading,setLoading]=useState(true)

useEffect(()=>{

     const fetchContext=async()=>{
        try {
            const getTexts= await getApiData("webtext");

            setLanguages(getTexts)

        } catch (error) {
            console.error(error)
        }finally{
            setLoading(false)
        }

       
     }

     
 fetchContext()



},[])

useEffect(()=>{
    localStorage.setItem("lang",language)
},[language])

return(
        <AppContext.Provider value={{language,setLanguage,languages,loading,}}>
            {children}
        </AppContext.Provider>
     )

    
 }

