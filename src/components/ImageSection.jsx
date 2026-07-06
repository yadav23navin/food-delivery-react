import background from "../assets/background.png";

function ImageSection() {
  return (
    <section className="image-section">
      <img src={background} alt="Promo" className="promo-image" />
    </section>
  );
}

export default ImageSection;