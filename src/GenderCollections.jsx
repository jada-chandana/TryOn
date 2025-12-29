import React from "react";
import { useNavigate } from "react-router-dom";
import Boyscategory from '../src/images/Boyscategory.jpeg';
import Girlcategory from '../src/images/Girlcategory.webp';
import "./GenderCollections.css";

const GenderCollections = () => {
  const navigate = useNavigate();

  return (
    <div className="gender-section">
      {/* FOR HIM */}
      <div className="gender-card">
        <div className="gender-text">
          <h2>For Girls</h2>
          <button onClick={() => navigate("/collections/him")}>
            View Collection →
          </button>
        </div>
        <img
        src={Girlcategory}
          alt="For Her"
          className="gender-img"
        />
      </div>

      {/* FOR HER */}
      <div className="gender-card">
        <div className="gender-text">
          <h2>For Boys</h2>
          <button onClick={() => navigate("/collections/her")}>
            View Collection →
          </button>
        </div>
        <img
          src= {Boyscategory}
          alt="For Him"
          className="gender-img"
        />
      </div>
    </div>
  );
};

export default GenderCollections;