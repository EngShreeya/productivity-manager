import React from "react";

const stats = [
  { value: "10K+", label: "Users" },
  { value: "500+", label: "Teams" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Support" },
];

function Stats() {
  return (
    <section id="stats" className="py-5 bg-light" aria-label="TaskFlow statistics">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">TaskFlow by the Numbers</h2>
          <p className="text-secondary mb-0">
            Trusted by growing teams to deliver consistent results.
          </p>
        </div>

        <div className="row g-4">
          {stats.map((stat) => (
            <div className="col-md-3 text-center" key={stat.label}>
              <div className="p-4 bg-white rounded-4 shadow-sm stat-card h-100">
                <p className="display-5 fw-bold text-primary mb-2">{stat.value}</p>
                <p className="text-secondary mb-0 fw-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
