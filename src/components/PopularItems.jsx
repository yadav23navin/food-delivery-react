import { useEffect, useState } from "react";
import foodData from "../../db.json";

function PopularItems({ addToCart }) {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/foods")
      .then((response) => response.json())
      .then((data) => {
        setFoods(data.slice(0, 5));
      })
      .catch((error) => {
        console.log("Fetch Error:", error);
        setFoods(foodData.foods.slice(0, 5));
      });
  }, []);

  return (
    <section className="popular-items">
      <h2>Popular Items</h2>

      <div className="scroll-wrapper">
        <div className="scroll-container">
          {foods.map((item) => (
            <div className="scroll-item" key={item.id}>
              {item.image && (
                <img src={item.image} alt={item.name} />
              )}

              <div className="food-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              <div className="food-info">
                <span>⭐ {item.rating}</span>
                <span>{item.time}</span>
              </div>

              <button
                className="add-btn"
                onClick={() => addToCart(item)}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </div>

      
    </section>
  );
}

export default PopularItems;
