
import  './button.css';

import Seta from '../assets/Vector.svg'

function Button({arrow,buttonstyle,loading,children,...props}){

    return(
        <button className={`button ${buttonstyle}`}>
            {children}{arrow && <img src={Seta}/>}
        </button>
    )
}

export default Button