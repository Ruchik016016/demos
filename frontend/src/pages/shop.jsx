import React from "react";
import "./shop.css";
import 'bootstrap/dist/css/bootstrap.min.css';


const products = [
  { id: 1, name: "DOZEN CUPCAKES", price: "$32.00", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
  { id: 2, name: "COOKIES AND CREAM", price: "$30.00", img: "https://images.unsplash.com/photo-1603532648955-039310d9ed75" },
  { id: 3, name: "GLUTEN FREE MINI DOZEN", price: "$31.00", img: "https://i.pinimg.com/1200x/9e/30/3f/9e303f50bf48980c41e8f1f5c8027353.jpg" },
  { id: 4, name: "COOKIE DOUGH", price: "$25.00", img: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb" },
  { id: 5, name: "VANILLA SALTED CARAMEL", price: "$05.00", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0" },
  { id: 6, name: "GERMAN CHOCOLATE", price: "$14.00", img: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7" }
];

export default function Shop() {
  return (
    <div>
    

      {/* Title */}
      <div className="container my-4">
        <h2 className="fw-bold">Shop</h2>

        {/* Filters */}
        <div className="d-flex justify-content-between align-items-center my-3">
          <input className="form-control w-50" placeholder="Search products" />
          <select className="form-select w-25">
            <option>Default sorting</option>
            <option>Price low to high</option>
            <option>Price high to low</option>
          </select>
        </div>

        {/* Products */}
        <div className="row">
          {products.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card product-card text-center">
                <img src={item.img} className="card-img-top" alt="cupcake" />
                <div className="card-body">
                  <span className="badge bg-light text-dark mb-2">Cupcake</span>
                  <h6 className="fw-bold mt-2">{item.name}</h6>
                  <p className="price">{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer text-white text-center p-4">
        <p className="mb-1">Working Hours: Mon–Fri 8:00–8:30 PM</p>
        <p className="mb-0">© 2025 Cake Shop</p>
      </footer>
    </div>
  );
}
