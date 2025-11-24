import React from "react";
import { FaChevronDown, FaAngleRight} from "react-icons/fa";
import { LuPlaneTakeoff } from "react-icons/lu";
import { Link } from "react-router-dom";



const Header = () => {
 
    return (
        <>
            <div className="main">
                <div className="container">
                    <div className="inner-main">
                        <div className="child-left">
                            <img src="assets/image/logo.png" alt="" />
                        </div>
                        <div className="child-mid">
                            <ul className="mainmenu">
                                <li><Link to="/">Home<i><FaChevronDown className="i" /></i></Link>
                                    <ul className="submenu">
                                        <li><Link to="/">homepage 01</Link></li>
                                        <li><Link to="/">homepage 02</Link></li>
                                        <li><Link to="/">homepage 03</Link></li>
                                    </ul>
                                </li>
                                <li><Link to="/">About</Link></li>
                                <li><Link to="/">Planes <i><FaChevronDown className="i" /></i></Link>
                                    <ul className="submenu">
                                        <li><Link to="/">Plane One</Link></li>
                                        <li><Link to="/">Plane Two</Link></li>
                                        <li><Link to="/">Plane Search</Link></li>
                                        <li><Link to="/">Plane Book</Link></li>
                                        <li><Link to="/">Plane Single</Link></li>
                                    </ul>
                                </li>
                                <li><Link to="/">Pages<i><FaChevronDown  className="i"/></i></Link>
                                    <ul className="submenu">
                                        <li><Link to="/">About Us</Link></li>
                                        <li><Link to="/">Package <i><FaAngleRight className="right" /></i></Link>
                                            <ul className="petamenu">
                                                <li><Link to="/">Package</Link></li>
                                                <li><Link to="/">Package Single</Link></li>
                                            </ul>
                                         </li>
                                        <li><Link to="/">Team <i><FaAngleRight className="right" /></i></Link>
                                        <ul className="petamenu">
                                            <li><Link to="/">Team</Link></li>
                                            <li><Link to="/">Team Single</Link></li>
                                        </ul>
                                </li>
                                <li><Link to="/">Testimonials</Link></li>
                                <li><Link to="/">Testimonials</Link></li>
                                <li><Link to="/">Faq</Link></li>
                                <li><Link to="/">Account Page <i><FaAngleRight className="right" /></i></Link>
                                    <ul className="petamenu">
                                        <li><Link to="/">Login</Link></li>
                                        <li><Link to="/">Register</Link></li>
                                        <li><Link to="/">forgot Password</Link></li>
                                    </ul>
                                </li>
                                <li><Link to="/">404 Error</Link></li>
                                <li><Link to="/">Coming Soon</Link></li>
                                <li><Link to="/">Terms Of Service</Link></li>
                                <li><Link to="/">Privacy Policy</Link></li>
                            </ul>
                        </li>
                        <li><Link to="/">Services <i> <FaChevronDown className="i" /></i></Link>
                            <ul className="submenu">
                                <li><Link to="/services">Services</Link></li>
                                <li><Link to="/Services Single">Services Single</Link></li>

                            </ul>
                        </li>
                        <li><Link to="/">Blog<i><FaChevronDown className="i" /></i></Link>
                            <ul className="submenu">
                                <li><Link to="/Blog">Blog</Link></li>
                                <li><Link to="/blog Single">Blog Single</Link></li>

                            </ul>
                        </li>
                        <li><Link to="/">Contact</Link></li>
                    </ul>
                </div>

                <div className="child-right">
                    <Link to="/" className="book-btn"><i><LuPlaneTakeoff /></i> Book Now </Link>
                </div>

            </div>
        </div >
     </div >

        </>
    )
}
export default Header