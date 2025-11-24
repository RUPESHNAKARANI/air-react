import React from "react";

const SerSingle = () => {
  return (
    <>
      <div className="ser-main">
        <div className="container">
          <div className="ser-innermain">
            <div class="ser-child-left">
              <div class="image-card">
                <img src="assets/image/24.jpg" alt="Plane" />
                <div class="post-footer">
                  <span>
                    <strong>John Lofton</strong>
                  </span>
                  <span>5.2k Comments</span>
                  <span>1.6k Like</span>
                  <span>Share</span>
                </div>
              </div>
            </div>

            <div class="ser-child-right">
              <div class="search-box">
              
                 <strong>Search</strong>
                
                <input type="text" placeholder="Search Here..." />
              </div>

              <div class="category-box">
          
                 <strong>Category</strong>
               
                <ul>
                  <li>
                    > Private Airline <span>(10)</span>
                  </li>
                  <li>
                    > Destinations <span>(15)</span>
                  </li>
                  <li>
                    > World Tour <span>(20)</span>
                  </li>
                  <li>
                    > Duplex Plane <span>(25)</span>
                  </li>
                  <li>
                    > Luxury Plane <span>(30)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default SerSingle;
