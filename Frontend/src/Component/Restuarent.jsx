import React, { useState } from "react";
import "./Restuarent.css";

const restaurants = [
  {
    name: "Somewhere Restaurant & Bar",
    rating: "4.0",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTzb1hE3j26e4wHydRCRX3GvaHjwR40LqtZw&s",
    cuisine: "Continental • North Indian",
    location: "Laxmi Building, Connaught Place, Delhi",
    price: "₹2300 for two",
    distance: "4.6 km",
    offer: "Flat 50% off on pre-booking",
    more: "+7 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking", "Free Mocktail", "Free Dessert"]
  },
  {
    name: "Openhouse Cafe",
    rating: "4.1",
    img: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
    cuisine: "Continental • North Indian",
    location: "Connaught Place, Delhi",
    price: "₹2000 for two",
    distance: "4.2 km",
    offer: "Flat 25% off on pre-booking",
    more: "+3 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking"]
  },
  {
    name: "Warehouse Cafe",
    rating: "4.1",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    cuisine: "Asian • North Indian",
    location: "Connaught Place, Delhi",
    price: "₹2500 for two",
    distance: "3.7 km",
    offer: "Flat 25% off on pre-booking",
    more: "+3 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking"]
  },
  {
    name: "The G.T. Road",
    rating: "4.3",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    cuisine: "Mughlai • North Indian",
    location: "CP, Delhi",
    price: "₹2400 for two",
    distance: "3.7 km",
    offer: "Flat 15% off on pre-booking",
    more: "+2 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking"]
  },
  {
    name: "Yeti – The Himalayan Kitchen",
    rating: "4.0",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754",
    cuisine: "Nepalese • Tibetan",
    location: "Connaught Place, Delhi",
    price: "₹2500 for two",
    distance: "4.4 km",
    offer: "Flat 20% off on pre-booking",
    more: "+1 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking"]
  },
  {
    name: "Berco’s – If You Love Chinese",
    rating: "4.1",
    img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    cuisine: "Chinese • Asian",
    location: "Connaught Place, Delhi",
    price: "₹1300 for two",
    distance: "4 km",
    offer: "Flat 10% off on pre-booking",
    more: "+1 more",
    bank: "Up to 10% off with bank offers",
    perks: ["Table booking"]
  }
];

export default function Restuarent() {
  const [index, setIndex] = useState(0);
  const visibleCards = 3;

  const next = () => {
    if (index + visibleCards < restaurants.length) {
      setIndex(index + visibleCards);
    }
  };

  const prev = () => {
    if (index - visibleCards >= 0) {
      setIndex(index - visibleCards);
    }
  };

  return (
    <section className="restaurant-section">
      <div className="restaurant-header">
        <h2>Discover best restaurants on Dineout</h2>
        <div className="arrows">
          <button onClick={prev} disabled={index === 0}>‹</button>
          <button
            onClick={next}
            disabled={index + visibleCards >= restaurants.length}
          >
            ›
          </button>
        </div>
      </div>

      <div className="restaurant-cards">
        {restaurants.slice(index, index + visibleCards).map((res, i) => (
          <div className="restaurant-card" key={i}>
            <div className="image-box">
              <img src={res.img} alt={res.name} />
              <span className="rating">{res.rating} ★</span>
              <h3>{res.name}</h3>
            </div>

            <div className="card-content">
              <div className="row">
                <span>{res.cuisine}</span>
                <span className="price">{res.price}</span>
              </div>

              <div className="row light">
                <span>{res.location}</span>
                <span>{res.distance}</span>
              </div>

              <div className="tags">
                {res.perks.map((p, idx) => (
                  <span key={idx}>✓ {p}</span>
                ))}
              </div>

              <div className="offer-bar">
                <span>💸 {res.offer}</span>
                <span className="more">{res.more}</span>
              </div>

              <div className="bank-offer">{res.bank}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
