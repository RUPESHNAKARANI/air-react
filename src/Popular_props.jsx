import React from "react";
import { CiHeart, CiWifiOn } from "react-icons/ci";
import { FaStar, FaCar } from "react-icons/fa6";
import { GiHeatHaze, GiAirplaneDeparture } from "react-icons/gi";
const Popular_Props = (p) =>{
    return(
        <>
        <div className="p-child">
          <div className="p-innerchild">
              <div class="card-image">
                <span class="badge">{p.badge}</span>
                <img src={p.img} alt="Jet Image" />
                <button class="fav-btn">
                  <CiHeart />
                </button>
              </div>
              <div class="card-content">
                <h3>Private Jet Charter</h3>
                <p class="subtext">Charter B1528</p>
                <div class="stars">
                 {p.star}
                 {p.star}
                 {p.star}
                 {p.star}
                 {p.star}
                </div>
                <div class="price">
                  $250 <span>/ Per Hour</span>
                </div>
                <div class="features">
                  <span>
                    <FaCar className="i" /> 10 - 14 Seats
                  </span>
                  <span>
                    <CiWifiOn className="i" /> Inflight Wifi
                  </span>
                  <span>
                    <GiHeatHaze className="i" /> AC
                  </span>
                </div>
                <a href="#" class="book-btn"> <GiAirplaneDeparture /> Book Now</a>
                
              </div>
            </div>
            </div>
        </>
    )
}
export default Popular_Props