import React from "react";
import { FaArrowRight,FaRegCircleCheck } from "react-icons/fa6";

const Dreams = () =>{
    return(
        <>
        <div className="d-main">
            <div className="container">
                <div className="d-innermain">
                    <div className="d-child">
         <img src="assets/image/01.jpg" alt=""  className="img1"/>
         <img src="assets/image/02.jpg" alt="" className="img2" />
                    </div>
                    <div className="d-child">
                        <span> ABOUT US  </span>
                        <h2>We Are Here To Make Your Dreams Come True</h2>
                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even.</p>

                        <ul>
                           <i className="f"> <FaRegCircleCheck /></i><li>Take a look at our round up of the best shows</li>
                            <i className="f"> <FaRegCircleCheck /></i><li>It has survived not only five centuries</li>
                           <i className="f"> <FaRegCircleCheck /></i><li>Lorem Ipsum has been the ndustry standard dummy text</li>
                    
                        </ul>

                      <div >
                     <a href="#">Discover More <i className="fa"><FaArrowRight /></i> </a>
                        </div>
                    </div>
                      
                </div>
            </div>
        </div>
        
        </>
    )
}
export default Dreams