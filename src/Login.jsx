import React, { useState } from "react";
import "./Login.css";

import logo from "../src/images/Brandstorelogo.webp";

const UserAuth = () => {
  const [view, setView] = useState("login");

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (view === "signup") {
      if (!formData.fullname.trim())
        newErrors.fullname = "Full name is required";

      if (!/^\S+@\S+\.\S+$/.test(formData.email))
        newErrors.email = "Enter a valid email";

      if (formData.password.length < 6)
        newErrors.password = "Password must be at least 6 characters";

      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";
    }

    if (view === "login") {
      if (!formData.email) newErrors.email = "Email is required";
      if (!formData.password) newErrors.password = "Password is required";
    }

    if (view === "forgot") {
      if (!/^\S+@\S+\.\S+$/.test(formData.email))
        newErrors.email = "Enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    alert(
      view === "login"
        ? "Logged in (frontend only)"
        : view === "signup"
          ? "Signup successful (frontend only)"
          : "Reset link sent (frontend only)"
    );
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
         <img src={logo} alt="logo" className="auth-logo" /> 

        <h3 className="auth-title">
          {view === "login"
            ? "LOGIN"
            : view === "signup"
              ? "SIGN UP"
              : "FORGOT PASSWORD"}
        </h3>

        {/* SIGNUP */}
        {view === "signup" && (
          <>
            <input
              name="fullname"
              placeholder="Full Name"
              value={formData.fullname}
              onChange={handleChange}
            />
            <p className="auth-error">{errors.fullname}</p>

            <input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <p className="auth-error">{errors.email}</p>

            <div className="password-wrapper">
              <input
                name="password"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
              />
              <span
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
            <p className="auth-error">{errors.password}</p>

            <input
              name="confirmPassword"
              placeholder="Confirm Password"
              type={showPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <p className="auth-error">{errors.confirmPassword}</p>
          </>
        )}

        {/* LOGIN */}
        {view === "login" && (
          <>
            <input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            <p className="auth-error">{errors.email}</p>

            <div className="password-wrapper">
              <input
                name="password"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
              />
              <span
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>
            <p className="auth-error">{errors.password}</p>

            <p className="forgot-text" onClick={() => setView("forgot")}>
              Forgot Password?
            </p>
          </>
        )}

        {/* FORGOT PASSWORD */}
        {view === "forgot" && (
          <>
            <input
              name="email"
              placeholder="Enter your registered email"
              value={formData.email}
              onChange={handleChange}
            />
            <p className="auth-error">{errors.email}</p>
          </>
        )}

        <button className="auth-btn" type="submit">
          {view === "login"
            ? "Login"
            : view === "signup"
              ? "Sign Up"
              : "Send Reset Link"}
        </button>

        {/* FOOTER */}
        <div className="auth-footer">
          {view === "login" && (
            <>
              Don't have an account?{" "}
              <span onClick={() => setView("signup")}>Sign Up</span>
            </>
          )}

          {view === "signup" && (
            <>
              Already have an account?{" "}
              <span onClick={() => setView("login")}>Login</span>
            </>
          )}

          {view === "forgot" && (
            <span onClick={() => setView("login")}>Back to Login</span>
          )}
        </div>
      </form>
    </div>
  );
};

export default UserAuth;