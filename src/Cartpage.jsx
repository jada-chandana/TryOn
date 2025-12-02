import React from "react";
import "./Cartpage.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { incrementQty, decrementQty, removeItem } from "./redux/cartSlice.js";

export default function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

const totalItems = cartItems.reduce(
    (sum, item) => sum +  item.qty,
    0
  );

console.log(totalItems);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    navigate("/payments", {
      state: { items: cartItems, total: totalPrice },
    });
  };

  const handlePayment = (item) => {
    navigate("/payments", {
      state: { items: [item], total: item.price * item.qty },
    });
  };

  return (
    <div className="cart-page">
      <div className="cart">
        <h2>Your Shopping Cart 🛒</h2>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty">Your cart is empty!</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.img} alt={item.name} className="cart-img" />

                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="brand">{item.brand}</p>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity">
                    <button onClick={() => dispatch(decrementQty(item.id))}>
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button onClick={() => dispatch(incrementQty(item.id))}>
                      +
                    </button>
                  </div>

                  <p>Subtotal: ₹{(item.price * item.qty).toFixed(2)}</p>

                  <div className="btn-group">
                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeItem(item.id))}
                    >
                      Remove
                    </button>

                    <button
                      className="payment-btn"
                      onClick={() => handlePayment(item)}
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
