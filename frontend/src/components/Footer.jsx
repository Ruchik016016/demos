import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-dark text-white pt-5">
    <div className="container">
      <div className="row">
        <div className="col-md-4 mb-4">
          <h5>CAKEZONE</h5>
          <p>Delicious cakes made with love. Visit us or order online.</p>
        </div>
        <div className="col-md-4 mb-4">
          <h5>Quick Links</h5>
          <ul className="list-unstyled">
            <li>Home</li>
            <li>About</li>
            <li>Menu</li>
            <li>Team</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="col-md-4 mb-4">
          <h5>Newsletter</h5>
          <input type="email" className="form-control mb-2" placeholder="Your Email" />
          <button className="btn btn-warning w-100">Sign Up</button>
          <div className="mt-3">
            <FaFacebook className="me-2" />
            <FaTwitter className="me-2" />
            <FaInstagram className="me-2" />
            <FaYoutube />
          </div>
        </div>
      </div>
      <hr className="bg-light" />
      <p className="text-center">&copy; 2025 CAKEZONE. All Rights Reserved.</p>
    </div>
  </footer>
);

export default Footer;
