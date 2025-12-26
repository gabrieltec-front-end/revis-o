import { useEffect, useState } from "react"



function Teste(){

const [data,setData]=useState(null)
const [loading,setLoading]=useState(false)
const [error,setError]=useState(null)
  
  
  
    useEffect(()=>{
        const getData=(data)=>{
            return new Promise((resolve,reject)=>{

                setTimeout(()=>{
                    if(data===1){
                        resolve("Dados carregados com sucesso")
                    }else{reject("Dados não requisitados")}
                },4000)



            })
        }
    getData(1)
    .then((result)=>{
        setData(result)
        setLoading(true)
    })
    .catch((error)=>{
        setData(error)
        setLoading(false)
    })



    },[])

   if(loading===true && data!==null){
    return <div>
        <p style={{color:"green"}}>Valor sendo carregado</p>
        <p style={{color:"yellow"}}>{data}</p>
        </div>
     
   }

    return(
        <div>
            <p>{data}</p>
            <p id="carregar"></p>
            
        </div>
    
   
    
    )


}





export default Teste