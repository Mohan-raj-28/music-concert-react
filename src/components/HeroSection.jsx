import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dznu2pk57/image/upload/v1762167010/Planst_du_eine_Veranstaltung__Hier_sind_5_Tipps_f%C3%BCr_eine_reibungslose_Organisation__1%EF%B8%8F%E2%83%A3_Fr%C3%BChz_goul2z.jpg')",
      }}
    >
      <div className="overlay">
        <h1>Plan, Discover, and Attend Events You Love</h1>
        <p>Find concerts, conferences, and festivals happening near you.</p>
        <Link to="/events">
          <button className="cta-btn">Explore Events</button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
