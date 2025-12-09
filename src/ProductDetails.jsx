// ProductDetails.js
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/cartSlice";

import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [mainImage, setMainImage] = useState("");

  // ZOOM STATES
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // DRAG STATES
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct") || "null");
    if (selectedProduct && String(selectedProduct.id) === String(id)) {
      setProduct(selectedProduct);
      setRating(selectedProduct.rating || 0);
      setMainImage(selectedProduct.images?.[0] || selectedProduct.img);
    }
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const handleAddToCart = () => {
    dispatch(
      addItem({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        img: mainImage,
        qty: 1,
      })
    );
    alert(`${product.name} added to cart!`);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/product/${product.id}`;
    if (navigator.share) {
      await navigator.share({ title: product.name, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link Copied!");
    }
  };

  // --- DRAG LOGIC ---
  const startDrag = (e) => {
    if (zoomLevel <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setStartPos({ x: e.clientX - translate.x, y: e.clientY - translate.y });
  };

  const duringDrag = (e) => {
    if (!isDragging) return;
    setTranslate({
      x: e.clientX - startPos.x,
      y: e.clientY - startPos.y,
    });
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  return (
    <div className="pd-page">
      <div className="pd-container">
        <button className="pd-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="pd-grid">

          {/* LEFT IMAGE SECTION */}
          <div className="pd-media">
            <img
              src={mainImage}
              alt={product.name}
              className="pd-image"
              onClick={() => {
                setZoomOpen(true);
                setZoomLevel(1);
                setTranslate({ x: 0, y: 0 });
              }}
              style={{ cursor: "zoom-in" }}
            />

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

          {/* RIGHT SIDE PRODUCT INFO */}
          <div className="pd-info">
            <h1 className="pd-title">{product.name}</h1>
            <p className="pd-brand">{product.brand}</p>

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

            <div className="pd-rating">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar
                  key={i}
                  className={`pd-star ${i <= rating ? "filled" : ""}`}
                  onClick={() => setRating(i)}
                />
              ))}
              <span className="pd-reviews">({product.reviews ?? 0} reviews)</span>
            </div>

            <div className="pd-desc">
              <h3>Description</h3>
              <p>{product.description || "No description available."}</p>
            </div>

            <div className="pd-footer">
              <button className="pd-addcart" onClick={handleAddToCart}>
                <FaShoppingCart /> Add to Cart
              </button>

              <button
                className="pd-buy"
                onClick={() =>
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
                  })
                }
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ZOOM POPUP */}
      {zoomOpen && (
        <div className="zoom-overlay" onClick={() => setZoomOpen(false)}>

          {/* ZOOM BUTTONS */}
          <div
            className="zoom-controls"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setZoomLevel((z) => Math.min(z + 0.3, 4))}>+</button>
            <button onClick={() => setZoomLevel((z) => Math.max(z - 0.3, 1))}>-</button>
            <button className="zoom-reset-btn"
              onClick={() => {
                setZoomLevel(1);
                setTranslate({ x: 0, y: 0 });
              }}
            >
              Clear
            </button>
          </div>

          {/* DRAGGABLE IMAGE */}
          <img
            src={mainImage}
            alt="zoomed"
            className="zoom-image-view"
            style={{
              transform: `translate(${translate.x}px, ${translate.y}px) scale(${zoomLevel})`,
              cursor: zoomLevel > 1 ? "grab" : "default",
            }}
            onMouseDown={startDrag}
            onMouseMove={duringDrag}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
