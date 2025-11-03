import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import EventCategories from "../components/EventCategories";
import FeaturedEvents from "../components/FeaturedEvents";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <EventCategories />
      <FeaturedEvents />
      <Footer />
    </>
  );
};

export default Home;
