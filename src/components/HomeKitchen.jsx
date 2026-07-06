import { useEffect, useState } from "react";
import foodData from "../../db.json";

function HomeKitchen({
  addToCart,
  searchTerm,
  refreshFoods,
}) {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/foods")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
      })
      .catch((err) => {
        console.log("Fetch Error:", err);
        setFoods(foodData.foods);
      });
  }, [refreshFoods]);

  const filteredFoods = foods.filter((food) =>
    food.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <section className="home-kitchen">
      <h2>Home Kitchen</h2>

      <div className="food-grid">
        {filteredFoods.length === 0 ? (
          <p>No dishes found.</p>
        ) : (
          filteredFoods.map((item) => (
            <div
              className="food-card"
              key={item.id}
              id={`food-${item.id}`}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                />
              ) : (
                <div className="no-image">
                  No Image
                </div>
              )}

              <div className="food-details">
                <h3>{item.name}</h3>

                <p className="food-price">
                  ₹{item.price}
                </p>
              </div>

              <div className="food-info">
                <div className="food-rating">
                  ⭐ {item.rating}
                </div>

                <div className="food-time">
                  {item.time}
                </div>

                <button
                  onClick={() =>
                    addToCart(item)
                  }
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default HomeKitchen;
