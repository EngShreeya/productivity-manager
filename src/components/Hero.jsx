import React from "react";

function Hero() {
  return (
    <section id="home" className="hero-gradient py-5">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5 hero-row">
          <div className="col-lg-6">
            <div className="pe-lg-4">
              <h1 className="display-4 fw-bold text-dark lh-sm mb-3">
                Boost Your Productivity with TaskFlow
              </h1>
              <p className="fs-5 text-secondary mb-4">
                Manage tasks, collaborate with your team, and track productivity
                in one powerful platform.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a href="#pricing" className="btn btn-primary btn-lg px-4">
                  Get Started
                </a>
                <a href="#testimonials" className="btn btn-outline-primary btn-lg px-4">
                  Watch Demo
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="bg-white border rounded-4 shadow-sm p-3 p-md-4 hero-image-card">
              <div className="ratio ratio-16x9 rounded-3 overflow-hidden">
                <img
                  src="https://placehold.co/900x560/e9f2ff/1b3a57?text=TaskFlow+Dashboard"
                  alt="TaskFlow product dashboard preview"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
