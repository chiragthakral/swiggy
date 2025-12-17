import React from "react";
import "./Food.css";

const cities = [
  "Bangalore",
  "Gurgaon",
  "Hyderabad",
  "Delhi",
  "Mumbai",
  "Pune",
  "Kolkata",
  "Chennai",
  "Ahmedabad",
  "Chandigarh",
  "Jaipur"
];

function Food() {
  return (
    <section className="food-section">
      <h2>Cities with food delivery</h2>

      <div className="city-grid">
        {cities.map((city, index) => (
          <div className="city-card" key={index}>
            <span>Order food online in</span>
            <strong>{city}</strong>
          </div>
        ))}

        {/* Show More */}
        <div className="city-card show-more">
          <strong>Show More</strong>
          <span className="arrow">⌄</span>
        </div>
      </div>
    </section>
  );
}

export default Food;
