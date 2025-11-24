import React from "react";
import { CiPlane, CiUser } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuPlaneTakeoff } from "react-icons/lu";

const Planetype = () => {
  return (
    <>
      <div className="form-main">
        <div className="container">
          <div className="form-innermain">
            <div className="form-child">
            
              <label>Plane Type</label>
                 <CiPlane className="icon"/>
              <select>
                <option>Select Your Plane</option>
                <option>Jet</option>
                <option>Helicopter</option>
                <option>Private Charter</option>
              </select>
            </div>
            <div className="form-child">
              <label>Arrival Date</label>
               <SlCalender className="icon"/>
              <input type="date"/>
            </div>
            <div className="form-child">
              <label>Departure Date</label>
                <SlCalender className="icon"/>
              <input type="date" />
            </div>
            <div className="form-child">
              <label>Passenger</label>
               <CiUser className="icon" />
              <select>
                <option>1 Passenger</option>
                <option>2 Passengers</option>
                <option>3 Passengers</option>
                <option>4+ Passengers</option>
              </select>
            </div>
            <div className="form-child">
             <a href="#" className="book-btn"> <i className="lu"><LuPlaneTakeoff  /></i> Book Now </a> 
             
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Planetype;
