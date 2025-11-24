import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const Teastimonial_props = (t) =>{
    return(
        <>
         <div className="tes-child">
            <div className="tes-innerchild">
                            <FaStar className="i" /><FaStar className="i" /><FaStar className="i" /><FaStar className="i" /><FaStar className="i" />
                            <FaQuoteLeft className="ie" />
                            <p> There are many variations of passages of Lorem Ipsum available, but the <br /> majority have suffered alteration in some form, by injected humour, or <br /> randomised words which don't look even slightly believable.</p>
                            <div className="tes-content">
                                <div className="tes-img">
                                    <img src={t.img} alt="" />
                                </div>
                                <div className="tes-info">
                                    <h4>{t.h4}</h4>
                                    <p>Client</p>
                                </div>
                            </div>
                     </div>    

                        </div>
        
        </>
    )
}
export default Teastimonial_props