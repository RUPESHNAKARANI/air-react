import React from "react";
import { CiUser } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { FaArrowRight } from "react-icons/fa6";


const Blog_Props = (b)=>{
    return(

        <>
        <div className="b-child">
              <div className="b-innerchild">
              <img src={b.img} alt="" />
                <span><CiUser className="i" />Nancy Castdo</span>
                 <span><SlCalender className="i" />May 11, 2024</span>
            </div>
                 <h3>There Are Many Variations Of Passages Available</h3>
         <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                  <a href="#" class="read-more">Read More <FaArrowRight className="i" /></a>
                
                </div>
        
        </>
    )
}
export default Blog_Props