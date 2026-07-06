import deliveryBoy from "../assets/DeliveryBoy.png";

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        <div className="contact-text">
          <h2>Do you have a question or want to become a seller?</h2>
          <p>Fill this form and our manager will contact you.</p>

          <form>
            <div className="form-group">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
            </div>

            <textarea placeholder="Your Message"></textarea>

            <button type="submit">Submit</button>
          </form>
        </div>

        <div className="contact-image">
          <img src={deliveryBoy} alt="Delivery Boy" />
        </div>

      </div>
    </section>
  );
}

export default ContactSection;