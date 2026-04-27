import React from "react";

const quickLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const socialLinks = [
  { label: "Facebook", icon: "Fb", href: "#" },
  { label: "Twitter", icon: "X", href: "#" },
  { label: "LinkedIn", icon: "In", href: "#" },
  { label: "Instagram", icon: "Ig", href: "#" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <div className="container">
        <div className="row gy-4 gx-lg-5 align-items-start">
          <div className="col-lg-5 col-md-6">
            <a href="#home" className="text-decoration-none d-inline-block mb-2">
              <span className="h4 fw-bold text-white mb-0">TaskFlow</span>
            </a>
            <p className="text-light-emphasis mb-0 pe-lg-5">
              A modern productivity platform to help teams plan, collaborate,
              and execute better every day.
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h3 className="h6 text-uppercase fw-bold mb-3">Quick Links</h3>
            <ul className="list-unstyled mb-0">
              {quickLinks.map((link) => (
                <li className="mb-2" key={link.label}>
                  <a
                    href={link.href}
                    className="text-light-emphasis text-decoration-none footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-4 col-md-12">
            <h3 className="h6 text-uppercase fw-bold mb-3">Follow Us</h3>
            <div className="d-flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="d-inline-flex align-items-center justify-content-center rounded-circle bg-secondary text-white text-decoration-none fw-semibold footer-social"
                  style={{ width: "40px", height: "40px" }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4 my-md-5" />

        <div className="text-center text-light-emphasis small">
          &copy; {currentYear} TaskFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
