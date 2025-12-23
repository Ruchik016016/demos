import { Link } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


const Navbar = () => {
  return (
    <>
      {/* Top Info Bar - Fixed */}
      <div className="bg-light py-2 fixed-top top-info">
        <div className="container d-flex justify-content-between small">
          <span><FaEnvelope /> info@example.com</span>
          <span><FaPhoneAlt /> +012 345 6789</span>
        </div>
      </div>

      {/* Main Navbar - Fixed */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top main-navbar">
        <div className="container">
          <Link className="navbar-brand" to="/">🍰 CAKEZONE</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/shop">Shop</Link></li>
              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  id="pageDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Page
                </Link>

                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/ProductDetail">Shop Detail</Link></li>
                  <li><Link className="dropdown-item" to="/ShoppingCart">Shopping Cart</Link></li>
                  <li><Link className="dropdown-item" to="/checkout">Checkout</Link></li>
                  <li><Link className="dropdown-item" to="/wishlist">Wishlist</Link></li>
                </ul>
              </li>

              <li className="nav-item"><Link className="nav-link" to="/blog">Blog</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Spacer so content doesn't go under navbar */}
      <div style={{ height: "110px" }}></div>
    </>
  );
};

export default Navbar;
