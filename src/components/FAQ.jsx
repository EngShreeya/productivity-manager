import React from "react";

const faqs = [
  {
    question: "Is TaskFlow free to use?",
    answer:
      "Yes. TaskFlow offers a free plan with essential features for individuals and small teams. You can upgrade whenever you need advanced capabilities.",
  },
  {
    question: "Can I upgrade anytime?",
    answer:
      "Absolutely. You can switch to a paid plan at any time from your account settings, and your workspace data remains intact.",
  },
  {
    question: "Does it support teams?",
    answer:
      "Yes. TaskFlow is built for teams with shared workspaces, task assignments, comments, and real-time collaboration tools.",
  },
  {
    question: "Is customer support available?",
    answer:
      "Customer support is available for all plans. Pro and Enterprise users also get priority assistance and faster response times.",
  },
];

function FAQ() {
  return (
    <section id="faq" className="py-5 bg-white">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="text-center mb-4">
              <h2 className="display-6 fw-bold mb-3">Frequently Asked Questions</h2>
              <p className="text-secondary mb-0">
                Everything you need to know about getting started with TaskFlow.
              </p>
            </div>

            <div className="accordion" id="faqAccordion">
              {faqs.map((faq, index) => {
                const headingId = `faq-heading-${index}`;
                const collapseId = `faq-collapse-${index}`;

                return (
                  <div className="accordion-item mb-3 border rounded-3" key={faq.question}>
                    <h3 className="accordion-header" id={headingId}>
                      <button
                        className={`accordion-button fw-semibold ${
                          index !== 0 ? "collapsed" : ""
                        }`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${collapseId}`}
                        aria-expanded={index === 0 ? "true" : "false"}
                        aria-controls={collapseId}
                      >
                        {faq.question}
                      </button>
                    </h3>
                    <div
                      id={collapseId}
                      className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                      aria-labelledby={headingId}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body text-secondary">{faq.answer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
