



export const FetchData = async({endpoint,params})=>{

    try {
        const url= new URL(`http:www.w3scholl/${endpoint}`);
        const response= await fetch(url,{method:"GET"});

        if(!response.ok){
            throw new error("error:",response.status)
        }
        const data= response.json();
        return data
    } catch (error) {
        console.error(error)
        
    }















    
}