import React from "react";

const categories = [
  { name: "Music", img: "https://res.cloudinary.com/dznu2pk57/image/upload/v1762161112/download_k8xxcx.jpg" },
  { name: "Tech", img: "https://res.cloudinary.com/dznu2pk57/image/upload/v1762161111/_._r4vmeo.jpg" },
  { name: "Art", img: "https://res.cloudinary.com/dznu2pk57/image/upload/v1762161113/Art_yrt7t0.jpg" },
  { name: "Sports", img: "https://res.cloudinary.com/dznu2pk57/image/upload/v1762161111/Collage_of_several_athletes_playing_different_sports___Premium_AI-generated_image_hbya0g.jpg"},
];

const EventCategories = () => (
  <section className="categories">
    <h2>Event Categories</h2>
    <div className="category-grid">
      {categories.map((cat, i) => (
        <div className="category-card" key={i}>
          <img src={cat.img} alt={cat.name} />
          <p>{cat.name}</p>
        </div>
      ))}
    </div>
  </section>
);

export default EventCategories;
