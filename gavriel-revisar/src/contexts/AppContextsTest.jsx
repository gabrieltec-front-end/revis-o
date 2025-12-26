import { Children,useContext,createContext, useState, useEffect } from "react";
import { getApiData } from "../sources/apiServices";


export const AppContext=createContext()


export const AppProvider=({children})=>{

    const [isLanguage,setLanguage]=useState("br");
    const [isLanguages,setLanguages]=useState();
    const [loading,setLoading]=useState(true);

    useEffect(()=>{

        const fetchContext= async()=>{
            try {
                const getTexts= getApiData("webtext")
                setLanguages(getTexts)
                
            } catch (error) {
                console.error(error)
            }
            finally{
                setLoading(false)
            }
        }

        fetchContext()

        return(
            <AppContext.Provider value={{loading,setLanguages,isLanguages,loading}}>
                {children}
            </AppContext.Provider>
        )

    },[])
}