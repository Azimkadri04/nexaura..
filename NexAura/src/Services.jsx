import React from "react";
import "./Services.css";

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="shape1"></div>
      <div className="shape5"></div>
      <div className="shape2"></div>
      <div className="shape3"></div>
      <div className="shape4"></div>
      <h1 className="services-title">Our Services</h1>
      <div className="services-cards">
        <div className="card">
          <div className="icon"><img src="images/computer.png" width={90} height={200} id="computer-ico"/></div>
          <h3>IT Solutions</h3>
          <h4>
            We offer end-to-end IT solutions, including custom software, mobile
            apps, web development, and cloud services tailored to your business
            needs.
          </h4>
        </div>

        <div className="card">
          <div className="icon"><img src="images/world.png" width={90} height={200} id="computer-ico"/></div>
          <h3>Web Development</h3>
          <h4>
            We design and develop responsive, high-performance websites tailored
            to your business needs. Our solutions are scalable, secure, and
            optimized for a seamless user experience.
          </h4>
        </div>

        <div className="card">
          <div className="icon"><img src="images/design.png" width={90} height={200} id="computer-ico"/></div>
          <h3>UI/UX Design</h3>
          <h4>
            We design intuitive and engaging interfaces that enhance user
            experience. Our focus is on usability, aesthetics, and
            user-centered design solutions.
          </h4>
        </div>

        <div className="card">
          <div className="icon"><img src="images/analytics.png" width={90} height={200} id="computer-ico"/></div>
          <h3>Data Analytics</h3>
          <h4>
            We analyze raw data to uncover patterns, trends, and insights that
            support smart decision-making. Our data-driven approach helps
            businesses optimize operations and solve real-world challenges.
          </h4>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
