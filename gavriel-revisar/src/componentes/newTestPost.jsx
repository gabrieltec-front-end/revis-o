import { useEffect, useState } from "react"



function Form(){

    const[formData,setFormData]=useState({
        name:"",
        email:"",
        message:""
    })
    const [isFormValid,setFormValid]=useState(false)
    const [isSubmitLoading,setSubmitLoading]=useState(false)
    const [isFormSubmitted,setFormSubmitted]=useState(false)

    const handleSubmit= async(e)=>{
        e.preventDefault()
        setSubmitLoading(true)
        try {
                const response= await fetch("jasdgdssa/webkit",{
                    method:"POST",
                    headers:{"Content-Type":"aplication/json"},
                    body:JSON.stringify({...formData,access_key:"35d3a7c0-1fe9-408a-ae5b-e2e7d1dedebf"})
                })
                if(response.ok){
                    setFormSubmitted(true)
                }else(
                    alert("Error ao enviar",response.error)
                )
            
        } catch (error) {
            console.error(error)
            
        }finally{
            setFormSubmitted(false)
            setFormData({
                name:"",
                email:"",
                message:""
            
            })
            document.getElementById("name").value="";
            document.getElementById("email").value="";
            document.getElementById("message").value="";
        }
    }



    useEffect(()=>{


        const isValidEmail=(email)=>{
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; return emailRegex.test(email); 
    }

    const isValid=formData.name.trim()&& isValidEmail(formData.email.trim())&&formData.message.trim()

        setFormValid(isValid)

        const handleChange=(e)=>{
            const {name,value}=e.target;

            setFormData({
                ...formData,
                [name]:value
            })
        }

    },[formData])








    return(
        <div className="container align-itens display-flex jc-center flex-column text-align-center">
            <div className="form-title">
                <h1>We love meeting new people and helping them. </h1>
            </div>
                <form onSubmit={handleSubmit}>
                <div className="display-flex text-align-center flex-column">
                    <div className="form-group display-flex">
                        <input className="form-input" name="name"
                         type="text"
                          id="name"
                           placeholder="Name*"
                           onChange={handleChange}  ></input>
                        <input className="form-input margin-left"
                         type="email"
                          id="email"
                          name="email"
                           placeholder="Email*"
                           onChange={handleChange} ></input>

                    </div>
                    <div className="form-group">
                        <textarea className="form-input"
                         id="message"
                          name="message"
                          onChange={handleChange} 
                           placeholder="Mensagem" rows="5">

                        </textarea>
                    </div>
                     </div>

                    <div className="form-group display-flex jc-end ">
                        {isFormSubmitted && <p className="text-primary">Sucesso</p>}
                       <button type="submit" disabled={!isFormValid || isFormloading} >Enviar</button>
                    </div>

               
            </form>

            
        </div>


    )
}

export default Form