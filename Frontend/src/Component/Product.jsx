import React, { useEffect, useState } from "react";
import "./Product.css";
import axios from 'axios'
import { Link } from "react-router-dom";
import Restuarent from "./Restuarent";
  

function Product() {
    
  const [products, setProducts] = useState([]);
   useEffect(() => {
    axios
      .get(`http://localhost:3000/`)
      .then((res) => setProducts(res.data.restaurent))
      .catch((err) => console.log(err));
  }, []);

  if (!products) return null;

  return (
    <section className="product-section">
      {/* Header */}
      <div className="product-header">
        <h2>Order our best food options</h2>

        <div className="nav-arrows">
          <button>←</button>
          <button>→</button>
        </div>
      </div>

      {/* Products */}
      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <Link to={`/Details/${Restuarent.id}`}>
            <img src={item.img} alt={item.name} />
            </Link>
            <p>{item.name}</p>




          </div>
        ))}
      </div>
    </section>
  );
}

export default Product;
