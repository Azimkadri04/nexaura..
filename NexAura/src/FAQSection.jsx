import React, { useState } from "react";
import "./FAQSection.css";

const faqs = [
  {
    question: "What industries do you work with?",
    answer:
      "We work with a wide range of industries including healthcare, education, e-commerce, finance, and startups — providing tailored digital solutions to match each business need."
  },
  {
    question: "How long does it take to build a website or app?",
    answer:
      "Project timelines vary depending on complexity and features. A basic website may take 2-4 weeks, while custom apps or platforms can take several weeks to a few months."
  },
  {
    question: "Do you offer ongoing support after development?",
    answer:
      "Yes, we provide post-launch support, maintenance, and updates to ensure your solution runs smoothly and stays up to date with the latest tech trends."
  },
  {
    question: "What tools do you use for UI/UX design?",
    answer:
      "We primarily use Figma and Adobe XD, focusing on user research, wireframing, and prototyping to deliver intuitive and engaging digital experiences."
  },
  {
    question: "How can data analytics help my business?",
    answer:
      "Data analytics helps you understand customer behavior, track performance, and make informed decisions. Our data analyst services uncover insights that drive efficiency and growth."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <div className="faq-left">
         <div className="line1"></div>
         <div className="line2"></div>
        <img src="images/student.png" className="faq-image" width={350} height={750} />
      </div>
      <div className="faq-right">
        <h2 className="faq-title">FAQ’S</h2>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div key={index} className="faq-block">
              <div
                className={`faq-item ${openIndex === index ? "open" : ""}`}
                onClick={() => toggleFaq(index)}
              >
                <span className="faq-question">
                  {index + 1}. {item.question}
                </span>
                <span
                 className={`arrow ${openIndex === index ? "rotate" : ""}`}
                >
                  {/* Chevron Down Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>

              {openIndex === index && (
                <div className="faq-content">
                  <hr />
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
