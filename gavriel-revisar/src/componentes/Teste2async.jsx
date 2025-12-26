import { useEffect, useState } from "react"



function Teste2(){
const [post,setPosts]=useState([])
const [error,setError]=useState(null)
    useEffect(()=>{


        const fetchData= async()=>{

            try {
                const response= await fetch("https://dnc-react-api.vercel.app/files/projectss")

            const data= await response.json();

            if(!response.ok){//Destino existe,mas respondeu como error
                    setError(`Erro na requisição:${response.status}${response.statusText}`)//Valores retornados caso cair nesta situação
                return;
              
            }
                  setPosts(data);
            } catch (error) {
                setError("error au buscar dados:"+error.message);
            }
            

        }
        fetchData()
    },[])

    return(
        <div>
           {post}
        {error}
        </div>
        
    )
}

export default Teste2