import React from "react";

const About = () => {
  return (
    <>
      {/* Page Header */}
      <div
        className="container-fluid py-5 mb-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1542826438-bd32f43d626f') center / cover no-repeat",
        }}
      >
        <div className="container text-center py-5">
          <h1 className="display-4 text-white fw-bold">ABOUT US</h1>
          <div className="d-inline-flex text-white">
            <p className="m-0">Home</p>
            <span className="mx-2">/</span>
            <p className="m-0 text-warning">About</p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-warning text-uppercase">About Us</h6>
          <h1 className="fw-bold">WELCOME TO CAKEZONE</h1>
          <hr
            className="mx-auto"
            style={{ width: "60px", borderTop: "4px solid orange" }}
          />
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
              alt="Cake"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-lg-6">
            <p className="fw-bold">
              Tempor erat elitr rebum clita. Diam dolor diam ipsum erat lorem sed
              stet labore lorem sit clita duo
            </p>
            <p className="text-muted">
              Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
              Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit.
            </p>

            <div className="row mt-4">
              <div className="col-sm-6 mb-3">
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-white p-3 me-3">
                    <i className="fa fa-heart fa-2x"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold">100% HEALTHY</h5>
                    <p className="mb-0 text-muted">
                      Fresh and quality ingredients
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 mb-3">
                <div className="d-flex align-items-start">
                  <div className="bg-warning text-white p-3 me-3">
                    <i className="fa fa-award fa-2x"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold">AWARD WINNING</h5>
                    <p className="mb-0 text-muted">
                      Best bakery services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Counter Section */}
      <div
        className="container-fluid py-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,.8), rgba(0,0,0,.8)), url('https://images.unsplash.com/photo-1608198093002-ad4e005484ec') center / cover no-repeat",
        }}
      >
        <div className="container">
          <div className="row text-center text-white">
            {[
              { title: "OUR EXPERIENCE", value: "12345", icon: "fa-star" },
              { title: "CAKE SPECIALIST", value: "12345", icon: "fa-user" },
              { title: "COMPLETE PROJECT", value: "12345", icon: "fa-check" },
              { title: "HAPPY CLIENTS", value: "12345", icon: "fa-smile" },
            ].map((item, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div className="bg-warning d-inline-flex p-3 mb-3">
                  <i className={`fa ${item.icon} fa-2x text-white`}></i>
                </div>
                <h1 className="fw-bold">{item.value}</h1>
                <p className="text-uppercase">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

   
    </>
  );
};

export default About;