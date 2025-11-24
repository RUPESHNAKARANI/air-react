import React from "react";

const Luxury_props = (L) =>{

    return(
        <>
         <div className="l-child">
            <div className="l-innerchild">
           <i> {L.i}</i>
        
        <h5>{L.span}</h5>
        <p>{L.p}</p>
        
                </div>
        </div>
        </>
    )
}
export default Luxury_props