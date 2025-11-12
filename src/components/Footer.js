import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Footer.css";
function Footer() {
    const { theme } = useContext(ThemeContext);
    return (
        <footer className={`footer-section ${theme}`}>
            <div className="container text-center py-4">
                <h5 className="footer-title">Hotel Zante</h5>
                <p className="footer-sub">Luxury Rooms & Premium Experience</p>

                <div className="social-icons d-flex justify-content-center gap-3 mt-3">
                    <a href="javascript:void(0)">
                        <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a href="javascript:void(0)">
                        <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a href="javascript:void(0)">
                        <i className="fa-brands fa-twitter"></i>
                    </a>
                </div>
                <hr className="footer-line" />
                <p className="copyright">
                    © {new Date().getFullYear()} Silverwink IT Training Institute.

                    All

                    Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
export default Footer;