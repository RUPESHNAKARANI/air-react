import React from "react";
import { FaArrowRight } from "react-icons/fa6";

const Hiro = () => {
  return (
    <>
      <div className="h-main">
        <div className="container">
          <div className="h-innermain">
            <div className="h-child">
              <h3>Welcome To Our Airfly!</h3>
              <h1>Luxury Experience <br />With Our Private Jet</h1>
              <p>
                There are many variations of passages available but the majority
                have suffered alteration in some form by injected humour
                or randomised words which don't look even slightly
                believable.
              </p>
              <div className="btn">
                <a href="#"className="btn-1">
                  Contact Us <i ><FaArrowRight className="ic"/></i>
                </a>
                <a href="#" className="btn-2">
                  About Us <i><FaArrowRight   className="ic"/></i>
                </a>
              </div>
            </div>
            <div className="h-child">
                <img src="assets/image/hero.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Hiro;
