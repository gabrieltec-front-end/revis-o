
import { useContext, useEffect, useState } from "react"
import Button from "../componentes/button"

import "./Form.css"
import { AppContext } from "../contexts/AppContexts"


function Formulario(){
  const appContext=useContext(AppContext)
const [formData,setFormData]=useState({
    name:" ",
    email:" ",
    message:" "

})
 const [isFormValid, setIsFormValid] = useState(false);

 const[isFormLoading,setIsFormLoading]= useState(false);
 const [isFormSubmitted,setFormSubmitted]= useState(false)

 const handleSubmit = async (e) => { 
    e.preventDefault(); 
    if (isFormValid) {
      //Lógica para enviar os dados
      setIsFormLoading(true) //Como se fosse estados de indicação de que este processo está ok para inciar
       try {
            const response= await fetch('https://api.web3forms.com/submit',{
                method: 'POST',
                headers:{ "Content-Type":"application/json"

                },
                body:JSON.stringify({...formData,access_key:"35d3a7c0-1fe9-408a-ae5b-e2e7d1dedebf"})
            })
            if(response.ok){
                setFormSubmitted(true)//Estado indicando que foi enviado com sucesso
            }else{alert("Erro ao enviar!")}
       } catch (error) {
                console.log("erro",e)
       }finally{setIsFormLoading(false)
             document.getElementById("name","email","message").value=""
            document.getElementById("email").value=""
        document.getElementById("message").value=""
        setFormData(
            {...formData,name:"",email:"",message:""}
        )
       }
            }
         }

   

 


 useEffect(()=>{

    const isValidEmail=(email)=>{
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; return emailRegex.test(email); 
    }

    const isValid=formData.name.trim()&&
                    isValidEmail(formData.email.trim())&&
                    formData.message.trim();//IsValid passa a ser true quando as tres condicionais serem ok
                                            //Ponto principal desta logica

        setIsFormValid(isValid);


 },[formData])

 const handleChange=(e)=>{
    const {name,value}=e.target;
    setFormData({
        ...formData,
        [name]:value}//Alterando o valor do formluario toda vez que digito,atualizando o estado do formData
                        //Consequentemente acionando o useEffect/por meio da desconstrução do evente
                        //{retornando o valor toda vez do objeto{..formData}}name entre cochetes para não ser valor estatico
                        //por conta da captura de evento


    )

 }
    return(
        <div className="container align-itens display-flex jc-center flex-column text-align-center">
            <div className="form-title">
                <h1> {appContext.languages[appContext.language].contact.title}</h1>
            </div>
                <form onSubmit={handleSubmit}>
                <div className="display-flex text-align-center flex-column">
                    <div className="form-group display-flex">
                        <input className="form-input" name="name"
                         type="text"
                          id="name"
                           placeholder={`${appContext.languages[appContext.language].contact.pl1}`}
                           onChange={handleChange}  ></input>
                        <input className="form-input margin-left"
                         type="email"
                          id="email"
                          name="email"
                           placeholder={`${appContext.languages[appContext.language].contact.pl2}`}
                           onChange={handleChange} ></input>

                    </div>
                    <div className="form-group">
                        <textarea className="form-input"
                         id="message"
                          name="message"
                          onChange={handleChange} 
                           placeholder={`${appContext.languages[appContext.language].contact.pl3}`} rows="5">

                        </textarea>
                    </div>
                     </div>

                    <div className="form-group display-flex jc-end ">
                        {isFormSubmitted && <p className="text-primary">Sucesso</p>}
                       <button type="submit" disabled={!isFormValid || isFormLoading } >Enviar</button>
                    </div>

               
            </form>

            
        </div>


    )
}


export default Formulario