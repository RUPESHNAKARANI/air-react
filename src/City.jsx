import React from "react";
import City_Props from "./City_props";



const City = () => {
  return(
    <>
      <div className="ci-main">
        <div className="container">
          <div className="ci-heading">
            <span> Packages </span>
            <strong>Tour Package For You</strong>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable <br /> content of a page when looking at its layout.
            </p>
          </div>
          <div className="ci-innermain">
            <City_Props img={'assets/image/9.jpg'} />
            <City_Props img={'assets/image/10.jpg'} />
            <City_Props img={'assets/image/11.jpg'} />
            
          </div>
        </div>
      </div>
    </>
  );
};
export default City
