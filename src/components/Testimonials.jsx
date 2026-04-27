import React from "react";

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Product Manager",
    feedback:
      "TaskFlow has completely transformed how our team plans and executes tasks. We now move faster with clear priorities.",
    avatar: "https://placehold.co/120x120/e9f2ff/1b3a57?text=AM",
  },
  {
    name: "Sara Khan",
    role: "Operations Lead",
    feedback:
      "The interface is intuitive and powerful. Our team adopted TaskFlow quickly and saw a noticeable productivity boost.",
    avatar: "https://placehold.co/120x120/f3e8ff/4a2d7a?text=SK",
  },
  {
    name: "Rohan Iyer",
    role: "Founder",
    feedback:
      "From collaboration to delivery tracking, TaskFlow became our single source of truth for day-to-day operations.",
    avatar: "https://placehold.co/120x120/e6fffa/134e4a?text=RI",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">Loved by Productive Teams</h2>
          <p className="text-secondary mb-0">
            Hear how teams use TaskFlow to collaborate better and deliver faster.
          </p>
        </div>

        <div
          id="testimonialsCarousel"
          className="carousel slide testimonial-carousel"
          data-bs-ride="carousel"
          aria-label="Customer testimonials"
        >
          <div className="carousel-indicators">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                type="button"
                data-bs-target="#testimonialsCarousel"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
                aria-current={index === 0 ? "true" : undefined}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="carousel-inner">
            {testimonials.map((item, index) => (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={item.name}
              >
                <article className="text-center px-3 px-md-5 py-4 py-md-5">
                  <img
                    src={item.avatar}
                    alt={`${item.name} avatar`}
                    className="rounded-circle shadow-sm mb-3"
                    width="96"
                    height="96"
                  />
                  <blockquote className="lead text-dark mb-4">
                    "{item.feedback}"
                  </blockquote>
                  <h3 className="h5 fw-bold mb-1">{item.name}</h3>
                  <p className="text-secondary mb-0">{item.role}</p>
                </article>
              </div>
            ))}
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialsCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialsCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
