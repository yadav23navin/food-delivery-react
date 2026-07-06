import cart from "../assets/cart.png";

function Navbar({ cartCount }) {
  const scrollToSection = (className) => {
    const section = document.querySelector(`.${className}`);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header>
      <nav className="container">
        <div className="logo">JTGeats</div>

        <div className="nav-links">
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("home-kitchen")}
          >
            Menu
          </button>

          <button
            onClick={() => scrollToSection("popular-items")}
          >
            Popular
          </button>

          <button
            onClick={() => scrollToSection("contact-section")}
          >
            Contact
          </button>
        </div>

        <button
          id="cart-button"
          onClick={() =>
            alert(`Items in cart: ${cartCount}`)
          }
        >
          <img src={cart} alt="cart" />
          <span className="cart-count">
            {cartCount}
          </span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;