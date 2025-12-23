import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div>
      {/* Top Bar */}
      <div className="bg-light py-2 border-bottom">
        <div className="container d-flex justify-content-between small">
          <div>
            <span className="me-3">USD</span>
            <span className="me-3">ENG</span>
            <span>Sign in</span>
          </div>
          <div>
            <FaSearch className="me-3" />
            <FaHeart className="me-3" />
            <FaShoppingCart /> <span className="ms-1">Cart: $0.00</span>
          </div>
        </div>
      </div>

     

      {/* Map */}
      <div className="container my-5">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=Frisco%20Colorado&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
        ></iframe>
      </div>

      {/* Locations */}
      <div className="container my-5">
        <div className="row text-center">
          {[
            {
              city: "San Bernardino",
              address: "795 W 5th St, San Bernardino, CA 92410, USA",
              phone: "+1 800-786-1000",
            },
            {
              city: "Los Angeles",
              address: "639 S Spring St, Los Angeles, CA 90014, USA",
              phone: "+1 213-612-3000",
            },
            {
              city: "San Bernardino",
              address: "1000 Lakepoint Dr, Frisco, CO 80443, USA",
              phone: "+1 800-786-1000",
            },
          ].map((loc, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <h6 className="fw-bold">{loc.city.toUpperCase()}</h6>
              <p className="mb-1"><FaMapMarkerAlt /> {loc.address}</p>
              <p className="mb-1"><FaPhoneAlt /> {loc.phone}</p>
              <p className="mb-0"><FaEnvelope /> Sweetcake@support.com</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="container contact-section">
      <div className="row align-items-start">

        {/* Left Content */}
        <div className="col-md-5 contact-left">
          <h2>Contact With us</h2>
          <p>Representatives or Advisors are available:</p>
          <p>Mon-Fri: 5:00am to 9:00pm</p>
          <p>Sat-Sun: 6:00am to 9:00pm</p>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuWUCOwYQesm-mNjWUpbPLlVOe81PZKn2u9utPqQlXn5kneA9hs26tskZd9-rM4iaY5_Q&usqp=CAU"
            alt="cake"
            className="cake-img"
          />
        </div>

        {/* Right Form */}
        <div className="col-md-7 contact-right">
          <div className="row g-4">
            <div className="col-md-6">
              <input type="text" placeholder="Name" />
            </div>
            <div className="col-md-6">
              <input type="email" placeholder="Email" />
            </div>
            <div className="col-12">
              <textarea rows="6" placeholder="Message"></textarea>
            </div>
            <div className="col-12">
              <button>SEND US</button>
            </div>
          </div>
        </div>

      </div>
    </div>
   
    </div>
  );
}
