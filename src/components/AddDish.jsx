import { useState } from "react";

function AddDish({ onClose, onDishAdded }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newDish = {
      name,
      image,
      price: Number(price),
      rating: 4.5,
      time: "30 mins",
    };

    try {
      const response = await fetch(
        "http://localhost:4000/foods",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newDish),
        }
      );

      const addedDish = await response.json();

      alert("Dish Added Successfully");

      setName("");
      setImage("");
      setPrice("");

      if (onDishAdded) {
        onDishAdded();
      }

      onClose();

      setTimeout(() => {
        const newFood = document.getElementById(
          `food-${addedDish.id}`
        );

        if (newFood) {
          newFood.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 1000);
    } catch (error) {
      console.error(error);
      alert("Failed to add dish");
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <section className="add-dish">
          <h2>Add Your Own Dish</h2>

          <p>
            Got a special homemade recipe? Add your
            dish and let food lovers discover it on
            JTGeats.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Dish Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

            <input
              type="text"
              placeholder="Image URL"
              value={image}
              onChange={(e) =>
                setImage(e.target.value)
              }
              required
            />

            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
              required
            />

            <button type="submit">
              Share Your Signature Dish
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AddDish;