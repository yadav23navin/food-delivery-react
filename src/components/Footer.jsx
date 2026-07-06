import facebook from "../assets/Facebook.svg";
import instagram from "../assets/insta.svg";

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            JTGeats
          </div>
          <p>
            Fresh homemade favorites, delivered warm
            to your doorstep.
          </p>
        </div>

        <div className="footer-highlights">
          <span>30 min delivery</span>
          <span>Trusted kitchens</span>
          <span>Fresh every day</span>
        </div>

        <div className="footer-connect">
          <p>Follow the flavor</p>
          <div className="footer-social">
            <img src={facebook} alt="Facebook" />
            <img src={instagram} alt="Instagram" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Made for happy meals at home.</span>
        <span>© 2026 JTGeats</span>
      </div>
    </footer>
  );
}

export default Footer;
