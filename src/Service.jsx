import React from "react";

import Travel from "./Travel";
import Header from "./Header";
import { FaAnglesRight } from "react-icons/fa6";

const Service = () => {
  return (
    <>
    
      <div className="se-main">
          <div className="se-innermain">
            <div className="se-child">
              <div className="se-innerchild">
                <strong>Services</strong>
                <ul >
                  <li>
                    <a href="#">Home</a> <i className="fa"><FaAnglesRight /> </i><span>Services</span> 
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      <Travel showHeader={false} />/
    </>
  );
};
export default Service;
