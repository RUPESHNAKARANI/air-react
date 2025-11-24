import React from "react";
import { GiAirplaneDeparture } from "react-icons/gi";
import { GiHelicopter } from "react-icons/gi";
import { MdOutlineChair , MdOutlineAttachMoney , MdOutlineCalendarMonth } from "react-icons/md";
import Travel_props from "./Travel_props";
import { FaArrowRight } from "react-icons/fa6";


const Travel = ({ showHeader = true }) =>{

    return(
        <>
      <div className="t-main">
        <div className="container">
            {/* Header section — show only if showHeader is true */}
          {showHeader && (
            <div className="t-heading">
                        <span> Services </span>
                        <strong>What We Offer</strong>
                        <p>  It is a long established fact that a reader will be distracted by the readable <br /> content of a page when looking at its layout.  </p>
                    </div>
                        )}
            <div className="t-innermain">

<Travel_props i={<GiAirplaneDeparture />} span={'Luxury Travel'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'} />

<Travel_props i={<MdOutlineCalendarMonth />} span={'Flexible Schedule'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'}/>

<Travel_props i={<MdOutlineAttachMoney />} span={'Affordable Cost'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'}/>

 <Travel_props i={<MdOutlineChair />} span={'Comfort Travel'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'}/>

 <Travel_props i={<GiHelicopter />} span={'Easy Transport'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'}/>

 <Travel_props i={<GiAirplaneDeparture />} span={'Fast Service'} p={"There are many variations of passages available but the majority have suffered alteration in some for injected humour or randomised words which don't look even slightly believable."} a={'Learn More'}/>

   
            </div>
        </div>
      </div>
        
        
        </>
    )
}
export default Travel