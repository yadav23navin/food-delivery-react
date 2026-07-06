import cuate from "../assets/cuate.png";

function Hero({ setShowAddDish, searchTerm, setSearchTerm }) {
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      alert("Please enter a dish name");
      return;
    }

    const section = document.getElementById("home-kitchen");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1>
            Authentic Home
            <br />
            food in India
          </h1>

          <p>
            JTGeats is a courier service in which authentic home
            <br />
            food is delivered to a customer.
          </p>

          <div className="search-bar">
            <input
              id="search-bar"
              type="text"
              placeholder="Search food you love"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button onClick={handleSearch}>
              Search
            </button>
          </div>

          <div className="hero-buttons">
            <button
              className="add-dish-btn"
              onClick={() => setShowAddDish(true)}
            >
              Add Your Dish
            </button>
          </div>
        </div>

        <img
          src={cuate}
          alt="Hero"
          className="cuate-image"
        />
      </div>
    </section>
  );
}

export default Hero;