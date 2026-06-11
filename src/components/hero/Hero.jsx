import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-card">
        <p className="subtitle">New Arrival</p>

        <h1>
          Discover Our
          <br />
          New Collection
        </h1>

        <p className="desc">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Ut elit tellus, luctus nec ullamcorper mattis.
        </p>

        <button>BUY NOW</button>
      </div>
    </section>
  );
};

export default Hero;