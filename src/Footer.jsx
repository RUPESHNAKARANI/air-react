import React from "react";
import { FaRegPaperPlane, FaXTwitter, FaRegClock } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import {
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      {/* Footer top Section */}

      <div className="footer-top-main">
        <div className="container">
          <div className="footer-top-innermain">
            <div className="footer-top-child">
              <h2>Subscribe To Our Newsletter</h2>
              <p>
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>
            </div>
            <div className="footer-top-child">
              <input type="email" placeholder="Enter Your Email" />
             <a href="#">
                <i>
                  <FaRegPaperPlane />
                </i>
                <span> Subscribe</span>
             </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer mid Section  */}
      <div className="footer-mid-main">
        <div className="container">
          <div className="footer-mid-innermain">
            <div className="footer-content">
              <img src="assets/image/1logo.png" alt="" />
              <p>
                There are many variations of the passages available but the
                majority have suffered alteration in some form.
              </p>
              <div className="social-icons">
                <i className="ic">
                  <CiFacebook />
                </i>
                <i className="ic">
                  <FaInstagram />
                </i>
                <i className="ic">
                  <FaXTwitter />
                </i>
              </div>
            </div>

            <div className="footer-content">
              <h4>Quick Links</h4>
              <ul>
                <li>About Us</li>
                <li>FAQ's</li>
                <li>Terms Of Service</li>
                <li>Privacy policy</li>
                <li>Our Services</li>
              </ul>
            </div>

            <div className="footer-content">
              <h4>Get Started</h4>
              <ul>
                <li>Register</li>
                <li>Our Package</li>
                <li>Contact Us</li>
                <li>Private Jet Cost</li>
                <li>Careers</li>
              </ul>
            </div>

            <div className="footer-content">
              <h4>Contact Us</h4>
              <ul>
                <li>
                  <i>
                    <FaMapMarkerAlt />
                  </i>{" "}
                  15/B Road, New York, USA
                </li>
                <li>
                  <i>
                    <FaPhoneAlt />
                  </i>{" "}
                  +2 123 4566 789
                </li>
                <li>
                  <i>
                    <FaRegEnvelope />
                  </i>{" "}
                  info@example.com
                </li>
                <li>
                  <i>
                    <FaRegClock />
                  </i>
                  Sun - Fri (10AM - 08PM)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Footer mid Section end */}
      {/* Footer bottom Section start */}

      <div className="footer-bottom-main">
          <div className="container">
            <div className="footer-bottom-innermain">
              <div className="footer-bottom-child">
              <p>
                © Copyright 2025 <span>AIRFLY</span> All Rights Reserved.
              </p>
            </div>
            </div>
          </div>
      </div>
    </>
  );
};
export default Footer;
