import React, { useEffect, useState } from "react";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("#features");

  useEffect(() => {
    const getActiveSection = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const { href } = navItems[i];
        const section = document.querySelector(href);

        if (section && section.offsetTop <= scrollPosition) {
          return href;
        }
      }

      return navItems[0].href;
    };

    const onScroll = () => {
      setActiveSection(getActiveSection());
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm"
        aria-label="Main navigation"
      >
        <div className="container py-2">
          <a className="navbar-brand fw-bold text-primary" href="#home">
            TaskFlow
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#taskflowNavbar"
            aria-controls="taskflowNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="taskflowNavbar">
            <ul className="navbar-nav ms-auto mb-3 mb-lg-0 align-items-lg-center">
              {navItems.map((item) => (
                <li className="nav-item" key={item.href}>
                  <a
                    className={`nav-link px-lg-3 py-2 ${
                      activeSection === item.href ? "active fw-semibold text-primary" : ""
                    }`}
                    href={item.href}
                    aria-current={activeSection === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="d-grid d-lg-flex gap-2 ms-lg-3">
              <a href="#pricing" className="btn btn-outline-secondary">
                Login
              </a>
              <a href="#pricing" className="btn btn-primary">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
