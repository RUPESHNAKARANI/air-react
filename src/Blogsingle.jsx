import React from "react";
import { FaAnglesRight } from "react-icons/fa6";

const BlogSingle = () => {
  return (
    <>
      <div className="bl-main">
        
        <div className="container">
          <div className="bl-innermain">
            <div class="bl-child-left">
              <div class="image-card">
                <img src="assets/image/24.jpg" alt="Plane" />
                
                <div class="post-footer">
                  <span> John Lofton </span>
                  <span>5.2k Comments</span>
                  <span>1.6k Like</span>
                  <span>Share</span>
                </div>
              </div>
            </div>

            <div class="bl-child-right">
              <div class="search-box">
                <strong>Search</strong>

                <input type="text" placeholder="Search Here..." />
              </div>

              <div class="category-box">
                <strong>Category</strong>

                <ul>
                  <li>
                    <i className="fa">
                      <FaAnglesRight />
                    </i>{" "}
                    Private Airline <span>(10)</span>
                  </li>
                  <li>
                    <i className="fa">
                      <FaAnglesRight />
                    </i>{" "}
                    Destinations <span>(15)</span>
                  </li>
                  <li>
                    <i className="fa">
                      <FaAnglesRight />
                    </i>{" "}
                    World Tour <span>(20)</span>
                  </li>
                  <li>
                    <i className="fa">
                      <FaAnglesRight />
                    </i>{" "}
                    Duplex Plane <span>(25)</span>
                  </li>
                  <li>
                    <i className="fa">
                      <FaAnglesRight />
                    </i>{" "}
                    Luxury Plane <span>(30)</span>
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
export default BlogSingle;
