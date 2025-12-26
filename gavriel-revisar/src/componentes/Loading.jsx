

import "../componentes/Loading.css"
import Loadingfrom from "../assets/loading.svg"


function Loading(){



    return(

        <div className="loading display-flex jc-center text-align-center align-center ">
            <h1> <img src={Loadingfrom}></img></h1>
        </div>
    )





}


export default Loading