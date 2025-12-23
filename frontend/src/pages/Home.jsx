import React from "react";
import { FaHeart, FaAward } from "react-icons/fa";
import { FaStar, FaUserTie, FaCheck, FaCoffee } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';

const statsData = [
  { icon: <FaStar />, title: "OUR EXPERIENCE", number: "12345" },
  { icon: <FaUserTie />, title: "CAKE SPECIALIST", number: "12345" },
  { icon: <FaCheck />, title: "COMPLETE PROJECT", number: "12345" },
  { icon: <FaCoffee />, title: "HAPPY CLIENTS", number: "12345" },
];
const cakes = [
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
  { name: "Birthday Cake", desc: "Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo", price: "$99.00", img: "https://i.pinimg.com/736x/9d/25/93/9d2593780fe22eba7acf1ea6e9e57110.jpg" },
];


const Home = () => (
  <>
    <main>
      <section className="hero-section d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-white">
              <h5 className="hero-subtitle">Super Crispy</h5>
              <h1 className="hero-title">CAKEZONE</h1>
              <h3 className="hero-tagline">THE BEST CAKE IN LONDON</h3>

              <div className="hero-buttons mt-4 d-flex align-items-center">
                <button className="btn btn-warning me-4 px-4 py-2 text-white fw-bold">
                  Read More
                </button>

                <div className="play-video d-flex align-items-center">
                  <div className="play-icon me-2">▶</div>
                  <span>Play Video</span>
                </div>
              </div>
            </div>

            <div className="col-md-6"></div>
          </div>
        </div>
      </section>
      {/* <========== ===========> */}
      <section className="about-section py-5">
        <div className="container">

          {/* Heading */}
          <div className="text-center mb-5">
            <h5 className="about-subtitle">About Us</h5>
            <h2 className="about-title">WELCOME TO CAKEZONE</h2>
          </div>

          <div className="row align-items-center">

            {/* Left Image */}
            <div className="col-md-5 mb-4 mb-md-0">
              <img
                src="https://i.pinimg.com/736x/0d/19/00/0d1900dad76d7480061d8cbccecfa79d.jpg"
                alt="Cake"
                className="img-fluid rounded shadow"
              />
            </div>

            {/* Right Content */}
            <div className="col-md-7">
              <h5 className="fw-bold mb-3">
                Tempor erat elitr rebum clita. Diam dolor diam ipsum erat lorem sed stet labore lorem sit clita duo
              </h5>

              <p className="text-muted">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum et tempor sit.
                Clita erat ipsum et lorem et sit, sed stet labore lorem sit clita duo
                justo et tempor eirmod magna dolore erat amet magna.
              </p>

              <div className="row mt-4">

                {/* Feature 1 */}
                <div className="col-md-6 mb-3">
                  <div className="about-box d-flex">
                    <div className="icon-box me-3">
                      <FaHeart />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">100% HEALTHY</h6>
                      <p className="text-muted mb-0">
                        Labore justo vero ipsum sit clita erat lorem magna clita nonumy dolor.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="col-md-6 mb-3">
                  <div className="about-box d-flex">
                    <div className="icon-box me-3">
                      <FaAward />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">AWARD WINNING</h6>
                      <p className="text-muted mb-0">
                        Labore justo vero ipsum sit clita erat lorem magna clita nonumy dolor.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
      {/* <========== ===========> */}
      <section className="stats-section py-5">
      <div className="container">
        <div className="row text-center">
          {statsData.map((stat, index) => (
            <div key={index} className="col-md-3 mb-4 mb-md-0">
              <div className="stat-box p-3">
                <div className="stat-icon mb-2">{stat.icon}</div>
                <h5 className="stat-number">{stat.number}</h5>
                <p className="stat-title">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    {/* <========== ===========> */}
    <section>
       <div className="container py-5">
      {/* Section Title */}
      <div className="text-center mb-5">
        <h5 className="text-orange">Menu & Pricing</h5>
        <h2 className="fw-bold">Explore Our Cakes</h2>
        <div className="btn-group mt-3">
          <button className="btn btn-dark text-orange active">Birthday</button>
          <button className="btn btn-dark text-white">Wedding</button>
          <button className="btn btn-dark text-white">Custom</button>
        </div>
      </div>

      {/* Cakes Grid */}
      <div className="row g-4 mb-5">
        {cakes.map((cake, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="card cake-card h-100">
              <img src={cake.img} className="card-img-top" alt={cake.name} />
              <div className="card-body">
                <h5 className="card-title">{cake.name}</h5>
                <p className="card-text">{cake.desc}</p>
              </div>
              <div className="card-footer">
                <span className="price">{cake.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cake Categories */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="category-card p-4">
            <h5>Birthday Cake</h5>
            <p>Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo amet tempor amet kasd lorem dolor ipsum.</p>
            <button className="btn btn-outline-dark">Read More →</button>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="category-card p-4">
            <h5>Wedding Cake</h5>
            <p>Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo amet tempor amet kasd lorem dolor ipsum.</p>
            <button className="btn btn-outline-dark">Read More →</button>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="category-card p-4">
            <h5>Custom Cake</h5>
            <p>Ipsum ipsum clita erat amet dolor sit justo sea eirmod diam stet sit justo amet tempor amet kasd lorem dolor ipsum.</p>
            <button className="btn btn-outline-dark">Read More →</button>
          </div>
        </div>
      </div>

      {/* Discount Section */}
      <div className="discount-section text-center py-5">
        <h3 className="text-white mb-3">30% Discount for This Summer</h3>
        <button className="btn btn-orange">Order Now</button>
      </div>
    </div>
    </section>
      

    </main>
  </>
);

export default Home;
