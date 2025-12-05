// HomeItems.js (Fully Corrected)
import React, { useState, useRef } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { FaShareAlt } from "react-icons/fa";
import "./HomeItems.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/cartSlice";

import Rednecklace from './assets/rednecklace.webp';
import Bluenecklace from './assets/bluenecklace.webp';
import Necklaces from './assets/rectnecklace.webp';
import Neck1 from './assets/neck1.webp';
import Neck2 from './assets/neck2.webp';
import Neck3 from './assets/neck3.webp';
import Neck4 from './assets/neck4.webp';
import Neck5 from './assets/neck5.webp';
import Ear1 from './assets/ear1.webp';
import Ear2 from './assets/ear2.webp';
import aspires2 from "../src/images/aspires2.png";

import Payments from './images/payments accepted.PNG';

// ⭐ Product List
const Necklace = [
  { id: 1, name: "Green Emerald Rose Gold Necklace", actualPrice: 1999, price: 150, image: Rednecklace,images:[Rednecklace, aspires2] },
  { id: 2, name: "Blue Square Pendant Necklace", actualPrice: 1200, price: 199, image: Bluenecklace,images:[Bluenecklace, aspires2] },
  { id: 3, name: "Oval Emerald Pendant Necklace", actualPrice: 1990, price: 199, image: Necklaces,images:[Necklaces, aspires2] },
  { id: 4, name: "Black Rectangle Pendant Necklace", actualPrice: 1200, price: 165, image: Rednecklace,images:[Ear2, aspires2] },
  { id: 5, name: "Multi Butterfly Layer Necklace", actualPrice: 1190, price: 201, image: Ear1,images:[Ear1, aspires2] },
  { id: 6, name: "Multi Butterfly Layer Necklace", actualPrice: 1190, price: 201, image: Neck1,images:[Neck1, aspires2] },
  { id: 7, name: "Good Stylish Earrings", actualPrice: 1290, price: 165, image: Ear1,images:[Ear1, aspires2] },
  { id: 8, name: "Leopard Face Earring & Necklace", actualPrice: 1290, price: 189, image: Neck2, images:[Neck2, aspires2] },
  { id: 9, name: "Face Earring & Necklace", actualPrice: 890, price: 201, image: Neck3,images:[Neck3, aspires2] },
  { id: 10, name: "Necklace with Elegant Style", actualPrice: 990, price: 201, image: Neck4,images:[Neck4, aspires2] },
  { id: 11, name: "Elegant Round Pendant Necklace", actualPrice: 1990, price: 201, image: Neck5, images:[Neck5, aspires2] },
  { id: 12, name: "Earrings with Simple Style", actualPrice: 1089, price: 190, image:Ear2, images:[Ear2, aspires2] },

   
];

const Addcart = () => {
  const dispatch = useDispatch();
  const [likedItems, setLikedItems] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // FIX: popup timer persist using useRef
  const popupTimerRef = useRef(null);

  // ❤️ Like Toggle
  const toggleLike = (id) => {
    if (likedItems.includes(id)) {
      setLikedItems(likedItems.filter((i) => i !== id));
      setPopupMessage("Removed from Likes ❤️");
    } else {
      setLikedItems([...likedItems, id]);
      setPopupMessage("Added to Likes ❤️");
    }

    setShowPopup(true);

    clearTimeout(popupTimerRef.current);
    popupTimerRef.current = setTimeout(() => setShowPopup(false), 900);
  };

  // 🔗 Share
  const shareProduct = (item) => {
    if (navigator.share) {
      navigator.share({
        title: item.name,
        text: "Check this product!",
        url: window.location.href
      });
    } else {
      alert("Sharing not supported on this device.");
    }
  };

  // 🛒 Add to Cart
  const addToCartRedux = (item) => {
    dispatch(
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.image,
        qty: 1,
      })
    );

    setPopupMessage(`✔ ${item.name} — added to your cart 🛒.`);
    setShowPopup(true);

    clearTimeout(popupTimerRef.current);
    popupTimerRef.current = setTimeout(() => setShowPopup(false), 1500);
  };

  return (
    <>
      <ul className="product-list">
        {Necklace.map((item) => (
          <li key={item.id} className="product-item">

            {/* ❤️ Like Button */}
            <div className="heart" onClick={() => toggleLike(item.id)}>
              {likedItems.includes(item.id)
                ? <FaHeart className="heart filled" />
                : <FaRegHeart className="heart outlined" />}
            </div>

            {/* 🔗 Share */}
            <div className="share-btn" onClick={() => shareProduct(item)}>
              <FaShareAlt className="share-icon" />
            </div>

            {/* 👈 FIXED — Clicking image now opens Product Details
                Important: we now save `img` + `images` so ProductDetails can load thumbnails */}
            <Link
              to={`/product/${item.id}`}
              onClick={() =>
                localStorage.setItem(
                  "selectedProduct",
                  JSON.stringify({
                    ...item,
                    // add fields ProductDetails expects:
                    img: item.image,                 // single image field
                    images: item.images || [item.image], // thumbnails array
                    reviews: item.reviews || 0,
                    description: item.description || "",
                  })
                )
              }
            >
              <img src={item.image} alt={item.name} />
            </Link>

            <h4>{item.name}</h4>

            <button className="add" onClick={() => addToCartRedux(item)}>
              Add to Cart
            </button>

            <div className="price-section">
              <span className="actual-price">₹{item.actualPrice}</span>
              <span className="discount-price">₹{item.price}</span>
            </div>

          </li>
        ))}
      </ul>

      {/* Payments Image */}
      <div className="payments-container">
        <img src={Payments} alt="Payments Accepted" className="payments-img" />
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay" role="status" aria-live="polite">
          <div className="popup-box">
            <p>{popupMessage}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Addcart;
