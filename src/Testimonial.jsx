import react from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import Teastimonial_props from "./Testimonials_props";

const Testimonial = () => {
    return (

        <>
            <div className="tes-main">
                <div className="container">
                    <div className="tes-heading">
                        <span> Testimonials </span>
                        <strong>What Client Say's</strong>
                        <p> It is a long established fact that a reader will be distracted by the readable <br /> content of a page when looking at its layout. </p>
                    </div>
                    <div className="tes-innermain">
                       <Teastimonial_props img={'assets/image/21.jpg'} h4={'Parker Jimenez'}/>
                       <Teastimonial_props img={'assets/image/22.jpg'} h4={'Sylvia H Green'}/>

                    </div>
                </div>
            </div>

        </>
    )
}
export default Testimonial