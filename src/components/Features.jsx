import React from "react";

const features = [
  {
    title: "Task Management",
    description: "Organize tasks with drag-and-drop simplicity.",
    iconClass: "bi bi-kanban",
  },
  {
    title: "Productivity Analytics",
    description: "Track performance and insights in real time.",
    iconClass: "bi bi-graph-up-arrow",
  },
  {
    title: "Team Collaboration",
    description: "Work together with your team seamlessly.",
    iconClass: "bi bi-people",
  },
];

function Features() {
  return (
    <section id="features" className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">Everything You Need to Stay Productive</h2>
          <p className="text-secondary mb-0">
            Built for teams that need speed, visibility, and seamless collaboration.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-md-4" key={feature.title}>
              <article className="card h-100 shadow border-0 text-center feature-card">
                <div className="card-body p-4 p-lg-5">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary fs-2 mb-3"
                    style={{ width: "72px", height: "72px" }}
                    aria-hidden="true"
                  >
                    <i className={feature.iconClass} />
                  </div>
                  <h3 className="h5 fw-bold mb-3">{feature.title}</h3>
                  <p className="text-secondary mb-0">{feature.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
