import React from "react";
import Team_props from "./Team_props";


const Team = () => {
  return (
    <>
      <div className="te-main">
        <div className="container">
          <div className="te-heading">
            <span>TEAM </span>
            <strong>Meet Our Team</strong>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable <br /> content of a page when looking at its layout.
            </p>
          </div>
          <div className="te-innermain"> 
          <Team_props img={'assets/image/12.jpg'} a={'Malissa Fierro'} p={'Pilot'}/>
          <Team_props img={'assets/image/13.jpg'} a={'Florence Long '} p={'Pilot'}/>
          <Team_props img={'assets/image/14.jpg'} a={' Melvin Castillo '} p={'Pilot'}/>
          <Team_props img={'assets/image/15.jpg'} a={' Johni Welsh '} p={'Pilot'}/>
          </div>
        </div>
      </div>
    </>
  );
};
export default Team;
