import React from "react";

const Travel_props = (T) =>{

    return(
        <>
         <div className="t-child">
            <div className="t-innerchild">
        <i>{T.i}</i>
        <h5>{T.span}</h5>
        <p>{T.p}</p>
    <a href="#">{T.a}</a>
        </div>
        </div>
        </>
    )
}
export default Travel_props