import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from './images/Brandstorelogo.webp';
import './Footer.css';

const Footer = () => {
    return (
        <footer>

            <div className="footer-container">

                <div className="footer-top">

                    {/* Brand */}
                    <div className="footer-brand">
                        <img src={logo} alt="Aspire jewellary logo" />
                        <p>
                           Discover your inner sparkle with Aspire — where every jewel tells your story.<br/>
                           Aspire — Your shine, our story.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="footer-links">
                        <div>
                            <h3>Shop</h3>
                            <ul>
                                <li><Link to="/products">All Products</Link></li>
                                <li><Link to="/categories">Categories</Link></li>
                                <li><Link to="/wishlist">Wishlist</Link></li>
                            </ul>
                        </div>

                        <div className="support-links">
                            <h3>Support</h3>
                            <ul>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                                <li><Link to="/faqs">FAQs</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h3>Policies</h3>
                            <ul>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                                <li><Link to="/terms">Terms of Service</Link></li>
                                <li><Link to="/returns">Returns & Refunds</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* Social */}
                    <div className="footer-social">
                        <h3>Follow Us</h3>
                        <div className="social-icons">
                            <a href="https://www.facebook.com/people/Aspire-TekHub-Solutions/61565362786512/" target="_blank"><FaFacebookF /></a>
                            <a href="https://www.instagram.com/aspireths/?hl=en" target="_blank"><FaInstagram /></a>
                            {/* <a href="https://twitter.com" target="_blank"><FaTwitter /></a> */}
                            <a href="https://www.linkedin.com/company/aspire-tekhub-solutions/?originalSubdomain=in" target="_blank"><FaLinkedinIn /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    © {new Date().getFullYear()} <span>Aspire Brand Store</span>. All rights reserved.
                </div>
        </div>

        </footer>
    );
};

export default Footer;
