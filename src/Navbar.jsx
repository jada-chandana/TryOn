import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  IoSearchOutline,
  IoNotifications,
  IoMenu,
  IoClose,
} from "react-icons/io5";
import { FaUser, FaShoppingCart } from "react-icons/fa";
import logo from "./images/Brandstorelogo.webp";
import "./Navbar.css";
import { useSelector } from "react-redux";
import { logout } from "./redux/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Component from "./Component";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const user = useSelector((state) => state.auth.user);
  const [profileOpen, setProfileOpen] = useState(false);
const dispatch = useDispatch();
const navigate = useNavigate();
  const totalItems = useSelector((state) => state.cart.totalItems);

  // Load cart count whenever cart updates
  useEffect(() => {
    const updateCartCount = () => {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
      setCartCount(totalQty);
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  return (
    <nav className={`navbar ${menuOpen ? "open" : ""}`}>
      <Component />
      <div className="nav-container">

        {/* Logo */}
        <NavLink className="logo" to="/Home" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="logo" />
        </NavLink>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
        </button>

        {/* Nav Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/Home" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products/Necklaces">Necklaces</NavLink>
          <NavLink to="/products/Rings">Rings</NavLink>
          <NavLink to="/products/Earrings">Earrings</NavLink>
          <NavLink to="/products/Bracelets">Bracelets</NavLink>
          <NavLink to="/About" onClick={() => setMenuOpen(false)}>AboutUs</NavLink>
          <NavLink to="/ContactUs" onClick={() => setMenuOpen(false)}>ContactUs</NavLink>
          <NavLink to="/TrackOrder" onClick={() => setMenuOpen(false)}>TrackOrder</NavLink>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search products..." />
          <IoSearchOutline className="search-icon" />
        </div>

        {/* Right Icons */}
        <div className="icon-group">
           {/* User / Profile */}
{/* User / Profile */}
{user ? (
  <div className="profile-wrapper">
    <img
      src={user.profile}
      alt="profile"
      className="profile-img"
      onClick={() => setProfileOpen(!profileOpen)}
      onError={(e) => (e.target.src = "/default-user.png")}
    />

    {profileOpen && (
      <div className="profile-dropdown">
        <p className="profile-name">{user.fullName}</p>

        <NavLink to="/Profile" onClick={() => setProfileOpen(false)}>
          My Profile
        </NavLink>

        <button
          onClick={() => {
            dispatch(logout());
            navigate("/Login");
          }}
        >
          Logout
        </button>
      </div>
    )}
  </div>
) : (
  <NavLink to="/Login" className="icon">
    <FaUser />
  </NavLink>
)}



          {/* User */}
          {/* <NavLink to="/Login" className="icon" onClick={() => setMenuOpen(false)}>
            <FaUser />
          </NavLink> */}

          {/* Cart */}
          <NavLink to="/Cartpage" className="icon cart-icon" onClick={() => setMenuOpen(false)}>
            <FaShoppingCart />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </NavLink>

          {/* Notifications */}
          <NavLink to="/Notifications" className="icon" onClick={() => setMenuOpen(false)}>
            <IoNotifications />
          </NavLink>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
