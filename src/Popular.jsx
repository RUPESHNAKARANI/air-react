import React from "react";
import { CiHeart, CiWifiOn } from "react-icons/ci";
import { FaStar, FaCar } from "react-icons/fa6";
import { GiHeatHaze, GiAirplaneDeparture } from "react-icons/gi";
import Popular_Props from "./Popular_props";

const Popular = () => {
  return (
    <>
      <div className="p-main">
        <div className="container">
            <div className="p-heading">
                    <span> Planes </span>
                   <strong>Luxury Plane For You</strong>
                 <p> It is a long established fact that a reader will be distracted by the readable <br /> content of a page when looking at its layout. </p>
              </div>
          <div className="p-innermain">
            <Popular_Props
              img={"assets/image/3.jpg"}
              badge={"Popular"}
              star={<FaStar />}
            />
            <Popular_Props img={"assets/image/4.jpg"} star={<FaStar />} />
            <Popular_Props
              img={"assets/image/5.jpg"}  
              badge={"Popular"}
              star={<FaStar />}
            />
            <Popular_Props img={"assets/image/6.jpg"} star={<FaStar />} />
            <Popular_Props img={"assets/image/7.jpg"} star={<FaStar />} />
            <Popular_Props
              img={"assets/image/8.jpg"}
              badge={"Popular"}
              star={<FaStar />}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default Popular;
