import React from "react";

function CTA() {
  return (
    <section id="cta" className="cta-gradient text-center text-white py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="p-4 p-md-5 rounded-4 border border-light border-opacity-25 bg-dark bg-opacity-25 shadow-lg">
              <h2 className="display-5 fw-bold mb-4">
                Start boosting your productivity today
              </h2>
              <a href="#pricing" className="btn btn-primary btn-lg px-5 py-3 fw-semibold">
                Get Started Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
