import React from "react";

const plans = [
  {
    name: "Free Plan",
    price: "₹0/month",
    features: [
      "Basic task management",
      "Limited storage",
      "Email support",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Pro Plan",
    price: "₹499/month",
    features: [
      "Advanced analytics",
      "Team collaboration",
      "Priority support",
    ],
    cta: "Choose Pro",
    featured: true,
  },
  {
    name: "Enterprise Plan",
    price: "Custom pricing",
    features: [
      "Unlimited users",
      "Dedicated manager",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">Choose the Plan That Fits Your Team</h2>
          <p className="text-secondary mb-0">
            Simple pricing for every stage, from personal tasks to enterprise scale.
          </p>
        </div>

        <div className="row g-4">
          {plans.map((plan) => (
            <div className="col-12 col-md-6 col-lg-4" key={plan.name}>
              <article
                className={`card h-100 pricing-card shadow-sm ${
                  plan.featured ? "featured-plan border border-primary shadow" : "border-0"
                }`}
              >
                <div className="card-body p-4 p-lg-5 d-flex flex-column">
                  {plan.featured && (
                    <span className="badge bg-primary align-self-start mb-3">
                      Most Popular
                    </span>
                  )}

                  <h3 className="h4 fw-bold mb-2">{plan.name}</h3>
                  <p
                    className={`fs-3 fw-bold mb-4 ${
                      plan.featured ? "text-primary" : "text-dark"
                    }`}
                  >
                    {plan.price}
                  </p>

                  <p className="text-uppercase small fw-semibold text-secondary mb-3">
                    Includes
                  </p>
                  <ul className="list-unstyled mb-4 flex-grow-1">
                    {plan.features.map((feature) => (
                      <li className="mb-2 text-secondary" key={feature}>
                        <span className="me-2 text-success">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#cta"
                    className={`btn w-100 ${
                      plan.featured ? "btn-primary" : "btn-outline-primary"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
