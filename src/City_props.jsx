import React from "react";

import { FaPlayCircle, FaUser } from "react-icons/fa";
import { MdOutlineWatchLater } from "react-icons/md";
import { GiAirplaneDeparture } from "react-icons/gi";

const City_Props = (ci) => {
  return (
    <>
      <div className="ci-child">
        <div className="ci-innerchild">
          <div class="card-image">
            <img src={ci.img} alt="" />
            <a href="#">
              <FaPlayCircle className="i" />
            </a>
          </div>
          <div class="card-content">
            <h3>The City Of Lights</h3>
            <div class="card-info">
              <span>
                <MdOutlineWatchLater className="cii" /> May 11, 2024
              </span>
              <span>
                <FaUser className="cii" />8 Passenger
              </span>
            </div>
            <div class="features">
              <a href="#" class="book-btn">
                <GiAirplaneDeparture className="cii" /> Book Now
              </a>
              <span>$250</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default City_Props
