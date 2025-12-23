import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaTimes } from "react-icons/fa";


const initialCart = [
  {
    id: 1,
    name: "T-SHIRT CONTRAST POCKET",
    price: 30.0,
    quantity: 0,
    img: "https://via.placeholder.com/80"
  },
  {
    id: 2,
    name: "DIAGONAL TEXTURED CAP",
    price: 32.5,
    quantity: 1,
    img: "https://via.placeholder.com/80"
  },
  {
    id: 3,
    name: "BASIC FLOWING SCARF",
    price: 47.0,
    quantity: 1,
    img: "https://via.placeholder.com/80"
  },
  {
    id: 4,
    name: "BASIC FLOWING SCARF",
    price: 30.0,
    quantity: 1,
    img: "https://via.placeholder.com/80"
  }
];

const ShoppingCart = () => {
  const [cart, setCart] = useState(initialCart);
  const [coupon, setCoupon] = useState("");

  const handleQuantity = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? {...item, quantity: Math.max(0, item.quantity + delta)} : item
    ));
  };

  const handleRemove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handleUpdateCart = () => {
    alert("Cart updated!");
  };

  const handleApplyCoupon = () => {
    alert(`Coupon "${coupon}" applied!`);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping cart</h2>
      <div className="row">
        {/* Left Column: Cart Items */}
        <div className="col-md-8">
          <table className="table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>QUANTITY</th>
                <th>TOTAL</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td className="d-flex align-items-center">
                    <img src={item.img} alt={item.name} width="50" className="me-2" />
                    <div>
                      {item.name} <br />
                      <small>${item.price.toFixed(2)}</small>
                    </div>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-light me-1" onClick={() => handleQuantity(item.id, -1)}>-</button>
                    {item.quantity}
                    <button className="btn btn-sm btn-light ms-1" onClick={() => handleQuantity(item.id, 1)}>+</button>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-light" onClick={() => handleRemove(item.id)}>
                      <FaTimes />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between mt-3">
            <button className="btn btn-outline-dark" onClick={() => alert("Continue shopping")}>Continue Shopping</button>
            <button className="btn btn-dark" onClick={handleUpdateCart}>Update Cart</button>
          </div>
        </div>

        {/* Right Column: Summary */}
        <div className="col-md-4">
          <div className="border p-3">
            <h5>Discount Codes</h5>
            <div className="d-flex mb-3">
              <input type="text" className="form-control me-2" value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" />
              <button className="btn btn-dark" onClick={handleApplyCoupon}>Apply</button>
            </div>

            <h5>Cart Total</h5>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Total: ${subtotal.toFixed(2)}</p>
            <button className="btn btn-dark w-100">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
