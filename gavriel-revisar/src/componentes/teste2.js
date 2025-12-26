




export const getApidat = async(endpoint,params)=>{
    try {
        const url= new URL (`http:www.3hscholls/url/${endpoint}`)
        const response= await fetch(url,{method:"GET"})
        if(!response.ok){
            throw new error (response.status)

            const data=response.json()
            return data
        }
        
    } catch (error) {
        console.error(error)
    }
}