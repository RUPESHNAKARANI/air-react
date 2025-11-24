import React from "react";
import { SlDiamond } from "react-icons/sl";
import Luxury_props from "./Luxury_props";
import { GiCommercialAirplane } from "react-icons/gi";
import { BsGlobe2 } from "react-icons/bs";

const Luxury = () =>{

    return(
        <>
      <div className="l-main">
        <div className="container">
            <div className="l-heading">
                        <span> Features </span>
                        <strong>Top Features</strong>
                        <p> It is a long established fact that a reader will be distracted by the readable <br /> content of a page when looking at its layout. </p>
                    </div>
            <div className="l-innermain">
              
    <Luxury_props i={<SlDiamond />} span={'Luxury And Comfort'} p={"There are many variations of passages available the majority have suffered alteration in some form by injected humour or randomised words which don't look even slightly believable."} />

   <Luxury_props i={<GiCommercialAirplane />} span={'Save And Secure'} p={"There are many variations of passages available the majority have suffered alteration in some form by injected humour or randomised words which don't look even slightly believable."} />
    
    <Luxury_props i={<BsGlobe2 />} span={'All Over The World'} p={"There are many variations of passages available the majority have suffered alteration in some form by injected humour or randomised words which don't look even slightly believable."}/>
            </div>
        </div>
      </div>
        
        
        </>
    )
}
export default Luxury