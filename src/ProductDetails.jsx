// ProductDetails.js
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/cartSlice"; // ✅ Redux import

import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch(); // ✅ Redux dispatcher

  const [product, setProduct] = useState(null);
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [mainImage, setMainImage] = useState("");

  // Load the selected product from localStorage
  useEffect(() => {
    const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct") || "null");

    if (selectedProduct && String(selectedProduct.id) === String(id)) {
      setProduct(selectedProduct);
      setRating(selectedProduct.rating || 0);
      setMainImage(selectedProduct.images?.[0] || selectedProduct.img);
    }
  }, [id]);

  if (!product) return <p>Loading...</p>;

  // -----------------------------------------
  // 🚀 Add to Cart (using Redux)
  // -----------------------------------------
  const handleAddToCart = () => {
    dispatch(
      addItem({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        img: mainImage,
        qty: 1, // default add 1
      })
    );

    alert(`${product.name} added to your cart! 🛒`);
  };

  // -----------------------------------------
  // 📤 Share Product
  // -----------------------------------------
  const handleShare = async () => {
    const url = `${window.location.origin}/product/${product.id}`;
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.description || "",
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Product link copied to clipboard!");
    }
  };

  return (
    <div className="pd-page">
      <div className="pd-container">
        <button className="pd-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="pd-grid">

          {/* -----------------------------------------
             PRODUCT IMAGES 
          ------------------------------------------ */}
          <div className="pd-media">
            <img src={mainImage} alt={product.name} className="pd-image" />

            <div className="pd-thumbnails">
              {(product.images?.length ? product.images : [product.img]).map(
                (imgSrc, index) => (
                  <img
                    key={index}
                    src={imgSrc}
                    alt="thumb"
                    className={`pd-thumb ${mainImage === imgSrc ? "active" : ""}`}
                    onClick={() => setMainImage(imgSrc)}
                  />
                )
              )}
            </div>
          </div>

          {/* -----------------------------------------
             PRODUCT INFO 
          ------------------------------------------ */}
          <div className="pd-info">
            <h1 className="pd-title">{product.name}</h1>
            <p className="pd-brand">{product.brand}</p>

            {/* PRICE */}
            <div className="pd-price-row">
              <div className="pd-price">
                <span className="pd-actual">₹{product.price}</span>
                {product.actualPrice && (
                  <span className="pd-discount">₹{product.actualPrice}</span>
                )}
              </div>

              <div className="pd-actions">
                <button
                  className={`pd-like ${liked ? "liked" : ""}`}  
                  onClick={() => setLiked(!liked)}
                >
                  <FaHeart />
                </button>
                <button className="pd-share" onClick={handleShare}>
                  <FiShare2 />
                </button>
              </div>
            </div>

            {/* RATING */}
            <div className="pd-rating">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar
                  key={i}
                  className={`pd-star ${i <= rating ? "filled" : ""}`}
                  onClick={() => setRating(i)}
                />
              ))}
              <span className="pd-reviews">
                ({product.reviews ?? 0} reviews)
              </span>
            </div>

            {/* DESCRIPTION */}
            <div className="pd-desc">
              <h3>Description</h3>
              <p>{product.description || "No description available."}</p>
            </div>

            {/* -----------------------------------------
               BUTTONS
            ------------------------------------------ */}
            <div className="pd-footer">
              {/* 🛒 Add to Cart (Redux) */}
              <button className="pd-addcart" onClick={handleAddToCart}>
                <FaShoppingCart /> Add to Cart
              </button>

              {/* 💳 Buy Now (go to payments) */}
              <button
                className="pd-buy"
                onClick={() => {
                  navigate("/Payments", {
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
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
