import React from "react";
import { getFeaturedEvents } from "../api/mockApi";

const FeaturedEvents = () => {
  const events = getFeaturedEvents();

  return (
    <section className="featured">
      <h2>Featured Events</h2>
      <div className="event-grid">
        {events.map((e) => (
          <div className="event-card" key={e.id}>
            <img src={e.image} alt={e.title} />
            <div className="event-info">
              <h3>{e.title}</h3>
              <p>{e.date}</p>
              <p>{e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedEvents;
