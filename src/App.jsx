import "./App.css";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HomeKitchen from "./components/HomeKitchen";
import PopularItems from "./components/PopularItems";
import ImageSection from "./components/ImageSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AddDish from "./components/AddDish";

function App() {
  const [cart, setCart] = useState([]);
  const [showAddDish, setShowAddDish] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [refreshFoods, setRefreshFoods] = useState(false);

  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Hero
        setShowAddDish={setShowAddDish}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {showAddDish && (
        <AddDish
          onClose={() => setShowAddDish(false)}
          onDishAdded={() =>
            setRefreshFoods((prev) => !prev)
          }
        />
      )}

      <section id="home-kitchen">
        <HomeKitchen
          addToCart={addToCart}
          searchTerm={searchTerm}
          refreshFoods={refreshFoods}
        />
      </section>

      <section id="popular-items">
        <PopularItems addToCart={addToCart} />
      </section>

      <ImageSection />

      <section id="contact">
        <ContactSection />
      </section>

      <Footer />
    </>
  );
}

export default App;