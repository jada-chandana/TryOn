import React, { useState } from "react";
import ProductCard from "./ProductCard";
import "./Rings.css";
import Ring1 from "../src/images/Ring1.png";
import Ring2 from "../src/images/Ring2.jpg";
import Ring5 from "../src/images/Ring5.jpg";
import aspires1 from "../src/images/aspires1.png";
import Payments from './images/payments accepted.PNG';
import Logobox from '../src/images/Jewellerybox.png';


const products = [
  { id: 1, name: "Crystal Heart Necklace", brand: "Glow Gems", actualPrice: 1499, price: 149, save: "Save up to 90%", images: [Ring1, Ring2, Ring5, Logobox, aspires1] },
  { id: 2, name: "Crystal Heart Necklace", brand: "Glow Gems", actualPrice: 1499, price: 149, save: "Save up to 90%", images: [Ring2, Ring5, Ring1, Logobox, aspires1] },
  { id: 3, name: "Crystal Heart Necklace", brand: "Glow Gems", actualPrice: 1499, price: 149, save: "Save up to 90%", images: [Ring1, Ring2, Ring5, Logobox, aspires1] },
  { id: 4, name: "Crystal Heart Necklace", brand: "Glow Gems", actualPrice: 1499, price: 149, save: "Save up to 90%", images: [Ring1, Ring2, Ring5, Logobox, aspires1] },


];

function Rings() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="necklaces-page">

      <h2>Export Quality Crystal Necklaces — Direct From the Factory To YOU
        💎</h2>

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} onAdd={() => addToCart(item)} />
        ))}
      </div>

      {/* ✅ BHIM UPI Section */}
      <div className="upi-section">
        <div className="payments-container">
          <img src={Payments} alt="Payments Accepted" className="payments-img" />
        </div>
      </div>
    </div>

  );
}

export default Rings;
