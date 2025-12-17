import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner">
      {/* Decorative Images */}
      {/* <img
        src="https://images.unsplash.com/photo-1542831371-29b0f74f9713"
        alt="groceries"
        className="banner-img left-img"
      /> */}

      {/* <img
        src="https://images.unsplash.com/photo-1553621042-f6e147245754"
        alt="food"
        className="banner-img right-img"
      /> */}

      {/* Content */}
      <div className="banner-content">
        <h1>
          Order food & groceries. Discover <br />
          best restaurants. Swiggy it!
        </h1>

        {/* Search */}
        <div className="search-wrapper">
          <div className="location-input">
            <span>📍</span>
            <input placeholder="Enter your delivery location" />
            <span>⌄</span>
          </div>

          <div className="search-input">
            <input placeholder="Search for restaurant, item or more" />
            <span>🔍</span>
          </div>
        </div>

        {/* Cards */}
        <div className="service-cards">
          <div className="card">
            <div>
              <h3>FOOD DELIVERY</h3>
              <p>FROM RESTAURANTS</p>
              <span className="badge">UPTO 60% OFF</span>
            </div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/5787/5787100.png"
              alt="food"
            />
            <div className="arrow">→</div>
          </div>

          <div className="card">
            <div>
              <h3>INSTAMART</h3>
              <p>INSTANT GROCERY</p>
              <span className="badge">UPTO 60% OFF</span>
            </div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              alt="grocery"
            />
            <div className="arrow">→</div>
          </div>

          <div className="card">
            <div>
              <h3>DINEOUT</h3>
              <p>EAT OUT & SAVE MORE</p>
              <span className="badge">UPTO 50% OFF</span>
            </div>
            <img
              src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
              alt="dine"
            />
            <div className="arrow">→</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
