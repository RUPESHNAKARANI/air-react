import React from "react";
import { BsEmojiSmile } from "react-icons/bs";
import CountUp from 'react-countup';

const Clients_props = (C) =>{

    return(
        <>
     
                    <div className="c-child">
                        <div className="c-innerchild">
                           <i>{C.i}</i>
                           <h2><CountUp end={C.h2} /></h2>
                           <span>{C.span}</span>
                        </div>  
                    </div>
                       
                
              
     
        </>
    )
}
export default Clients_props