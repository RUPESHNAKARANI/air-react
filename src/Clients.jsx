import React from "react";
import { BsEmojiSmile } from "react-icons/bs";
import { IoIosMan } from "react-icons/io";
import { FaPlaneDeparture ,FaAward } from "react-icons/fa";
import Clients_props from "./Clients_props";

const Clients = () =>{

    return(
        <>
        <div className="c-main">
            <div className="container">
                
                <div className="c-innermain">
                    
                    <Clients_props i={<BsEmojiSmile/>} h2={'30'} span={'+ Happy Clients'}/>
                     <Clients_props i={<IoIosMan />} h2={'100'} span={'+ Expert Pilots'}/>
                      <Clients_props i={<FaPlaneDeparture />} h2={'80'} span={'+ Jet Airplane'}/>
                       <Clients_props i={<FaAward />} h2={'50'} span={'+ Win Awards'}/>
                   
                </div>
            </div>
        </div>
     
        </>
    )
}
export default Clients