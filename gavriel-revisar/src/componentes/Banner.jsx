

import "./Banner.css";

function Banner(props){

    return(
        <div className=" banner  " style={{backgroundImage:`url(${props.image})`}}>
            <div className="container  display-flex jc-center">
            
                <div className="titulo">{props.title}</div>
            </div>
        </div>
    )
}

export default Banner