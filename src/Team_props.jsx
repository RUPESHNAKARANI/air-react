import React from "react";
import { IoLogoFacebook } from "react-icons/io";
import { FaInstagram,FaLinkedin ,FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


const Team_props =(T) =>{
    return(
        <>
          <div className="te-child">
                  <img src={T.img} alt="" />
                <div className="te-team">
                    <a href="#">{T.a}</a> 
                    <p>{T.p}</p>
                    <IoLogoFacebook className="i"/>
                    <FaXTwitter className="i" />
                    <FaInstagram  className="i"/>
                    <FaLinkedin  className="i"/>
                    <FaYoutube  className="i"/>
                </div>
            </div>
        
        
        </>
    )
}
export default Team_props