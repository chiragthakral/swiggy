// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "./Details.css";
// import Restuarent from "../Component/Restuarent";

// function Details() 
//    {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios
//       .get(`http://localhost:3000/`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.log(err));
//   }, [id]);
 


//   if (!Restuarent) {
//     return <h2 className="no-data">No Food Details Available</h2>;
//   }

//   const { name, img, description, advantages, disadvantages } = Restuarent;

//   return (
//     <div className="details-page fade-in">
  
//       <button className="back-btn" onClick={() => navigate(-1)}>
//         ← Back
//       </button>

     
//       <div className="details-card">
     
//         <div className="image-box">
//           <img src={product.img} alt={name} />
//         </div>

   
//         <div className="content-box">
//           <h1>{name}</h1>
//           <p className="description">{description}</p>

//           <div className="info-section">
//             <div className="pros">
//               <h3>✅ Advantages</h3>
//               <ul>
//                 {advantages.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//               </ul>
//             </div>

//             <div className="cons">
//               <h3>❌ Disadvantages</h3>
//               <ul>
//                 {disadvantages.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           <button className="order-btn">Order Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Details;

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/`)
      .then((res) => setProduct(res.data.restaurent))
      .catch((err) => console.log(err));
  }, [id]);


  if (!product) {
    return <h2 className="no-data">Loading Food Details...</h2>;
  }

  const {
    name,
    img,
    description,
    advantages = [],
    disadvantages = [],
  } = product;

  return (
    <div className="details-page fade-in">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-card">
        <div className="image-box">
          <img src={img} alt={name} />
        </div>

        <div className="content-box">
          <h1>{name}</h1>
          <p className="description">{description}</p>

          <div className="info-section">
            <div className="pros">
              <h3>✅ Advantages</h3>
              <ul>
                {advantages.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="cons">
              <h3>❌ Disadvantages</h3>
              <ul>
                {disadvantages.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <button className="order-btn">Order Now</button>
        </div>
      </div>
    </div>
  );
}

export default Details;
