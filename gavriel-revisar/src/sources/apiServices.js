export const getApiData= async (endpoint,param)=>{

    try { const url= new URL(`https://dnc-react-api.vercel.app/files/${endpoint}`);
            const response= await fetch(url,{
                method:'GET',

            })

            if(!response.ok) { throw new Error(`Error ao recuperar dados:${response.status}`)}

            const data= response.json()

            return data
        
    } catch (e) {
        console.error("catch:",e)
    }






}