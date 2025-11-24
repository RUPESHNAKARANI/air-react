import React from "react";
import Blog_Props from "./Blog_Props";

const Blog = ({ showHeader = true }) => {
  return (
    <>
      <div className="b-main">
        <div className="container">
            {/* Header section — show only if showHeader is true */}
          {showHeader && (
          <div className="b-heading">
            <span> OUR BLOG </span>
            <strong>Latest News & Blog</strong>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable <br /> content of a page when looking at its layout.
            </p>
          </div>
          )}
          <div className="b-innermain"> 
            
             <Blog_Props img={"assets/image/18.jpg"} />
                <Blog_Props img={"assets/image/19.jpg"} />
                   <Blog_Props img={"assets/image/20.jpg"} />

        </div>
          </div>
        </div>
      

    </>

  );
};
export default Blog
