import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { FaShareAlt } from "react-icons/fa";
import "./HomeItems.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/cartSlice";

// Images
import Rednecklace from "./assets/rednecklace.webp";
import Bluenecklace from "./assets/bluenecklace.webp";
import Necklaces from "./assets/rectnecklace.webp";
import Neck1 from "./assets/neck1.webp";
import Neck2 from "./assets/neck2.webp";
import Neck3 from "./assets/neck3.webp";
import Neck4 from "./assets/neck4.webp";
import Neck5 from "./assets/neck5.webp";
import Ear1 from "./assets/ear1.webp";
import Ear2 from "./assets/ear2.webp";
import aspires2 from "../src/images/aspires2.png";
import Payments from "./images/payments accepted.PNG";
import Logobox from '../src/images/Jewellerybox.png';

// ⭐ Product List
const Necklace = [
  {
    id: 1,
    name: "Green Emerald Rose Gold Necklace",
    actualPrice: 1999,
    price: 150,
    image: Rednecklace,
    images: [Rednecklace, Logobox, aspires2],
  },
  {
    id: 2,
    name: "Blue Square Pendant Necklace",
    actualPrice: 1200,
    price: 199,
    image: Bluenecklace,
    images: [Bluenecklace, Logobox, aspires2],
  },
  {
    id: 3,
    name: "Oval Emerald Pendant Necklace",
    actualPrice: 1990,
    price: 199,
    image: Necklaces,
    images: [Necklaces,Logobox, aspires2],
  },
  {
    id: 4,
    name: "Black Rectangle Pendant Necklace",
    actualPrice: 1200,
    price: 165,
    image: Rednecklace,
    images: [Ear2, Logobox, aspires2],
  },
  {
    id: 5,
    name: "Multi Butterfly Layer Necklace",
    actualPrice: 1190,
    price: 201,
    image: Ear1,
    images: [Ear1, Logobox, aspires2],
  },
  {
    id: 6,
    name: "Multi Butterfly Layer Necklace",
    actualPrice: 1190,
    price: 201,
    image: Neck1,
    images: [Neck1, Logobox, aspires2],
  },
  {
    id: 7,
    name: "Good Stylish Earrings",
    actualPrice: 1290,
    price: 165,
    image: Ear1,
    images: [Ear1, Logobox, aspires2],
  },
  {
    id: 8,
    name: "Leopard Face Earring & Necklace",
    actualPrice: 1290,
    price: 189,
    image: Neck2,
    images: [Neck2, Logobox, aspires2],
  },
  {
    id: 9,
    name: "Face Earring & Necklace",
    actualPrice: 890,
    price: 201,
    image: Neck3,
    images: [Neck3, Logobox, aspires2],
  },
  {
    id: 10,
    name: "Necklace with Elegant Style",
    actualPrice: 990,
    price: 201,
    image: Neck4,
    images: [Neck4, Logobox, aspires2],
  },
  {
    id: 11,
    name: "Elegant Round Pendant Necklace",
    actualPrice: 1990,
    price: 201,
    image: Neck5,
    images: [Neck5, Logobox, aspires2],
  },
  {
    id: 12,
    name: "Earrings with Simple Style",
    actualPrice: 1089,
    price: 190,
    image: Ear2,
    images: [Ear2, Logobox, aspires2],
  },
];

const Addcart = () => {
  const Navigate = useNavigate()
  const Buy = () => {
    Navigate("/Payments", {
      state: {
        items: [
          {
            id: product.id,
            name: product.name,
            brand: product.brand,
            img: mainImage,
            price: product.price,
            qty: 1,
          },
        ],
        total: product.price,
      },
    });
  }
  const dispatch = useDispatch();
  const [likedItems, setLikedItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // popup timer persist using useRef
  const popupTimerRef = useRef(null);

  // ❤️ Like Toggle
  const toggleLike = (id) => {
    if (likedItems.includes(id)) {
      setLikedItems(likedItems.filter((i) => i !== id));
      setPopupMessage("UnLiked 💔");
    } else {
      setLikedItems([...likedItems, id]);
      setPopupMessage("Liked ❤️");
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
        url: window.location.href,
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

    setPopupMessage(`✔ ${item.name} — added to cart 🛒.`);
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
              {likedItems.includes(item.id) ? (
                <FaHeart className="heart filled" />
              ) : (
                <FaRegHeart className="heart outlined" />
              )}
            </div>

            {/* 🔗 Share */}
            <div className="share-btn" onClick={() => shareProduct(item)}>
              <FaShareAlt className="share-icon" />
            </div>

            {/* ⭐ ONLY IMAGE IS CLICKABLE */}
            <Link
              to={`/product/${item.id}`}
              className="img-link"
              onClick={() =>
                localStorage.setItem(
                  "selectedProduct",
                  JSON.stringify({
                    ...item,
                    img: item.image,
                    images: item.images || [item.image],
                    reviews: item.reviews || 0,
                    description: item.description || "",
                  })
                )
              }
            >
              <div className="product-image-wrapper">
                <img src={item.image} alt={item.name} className="main-img" />

                <img
                  src={(item.images && item.images[1]) ? item.images[1] : item.image}
                  alt={`${item.name} hover`}
                  className="hover-img"
                />

                <div className="hover-overlay">
                  <button
                    className="add hover-add"
                    onClick={(e) => {
                      e.preventDefault(); // Stop navigation
                      addToCartRedux(item);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>

            {/* ⭐ NAME + PRICE → NOT CLICKABLE */}
            <div className="info-section">
              <h4 className="product-name">{item.name}</h4>

              <button
                className="buy-now-btn"
                onClick={(e) => {
                  e.preventDefault(); // stop Link interference

                  localStorage.setItem(
                    "selectedProduct",
                    JSON.stringify({
                      ...item,
                      img: item.image,
                      images: item.images || [item.image],
                      reviews: item.reviews || 0,
                      description: item.description || "",
                    })
                  );

                  Navigate("/Payments", {
                    state: {
                      items: [
                        {
                          id: item.id,
                          name: item.name,
                          img: item.image,
                          price: item.price,
                          qty: 1,
                        },
                      ],
                      total: item.price,
                    },
                  });
                }}
              >
                Buy Now
              </button>


              <div className="price-section">
                <span className="actual-price">₹{item.actualPrice}</span>
                <span className="discount-price">₹{item.price}</span>
              </div>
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
