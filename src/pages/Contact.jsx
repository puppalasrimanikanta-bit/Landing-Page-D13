import "./Contact.css";

function Contact() {
  return (
    <div className="contact-banner">
      <div className="overlay">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Get in touch with us for admissions,
          inquiries, or any assistance.
        </p>

        <div className="contact-container">

          <div className="contact-card">
            <h3>School Information</h3>
            <p><strong>📍 Address:</strong> 123 School Street, Hyderabad</p>
            <p><strong>📞 Phone:</strong> +91 98765 43210</p>
            <p><strong>📧 Email:</strong> info@school.com</p>
            <p><strong>🕒 Office Hours:</strong> Mon - Sat (9 AM - 5 PM)</p>
          </div>

          <div className="contact-card">
            <h3>Send a Message</h3>

            <input type="text" placeholder="Enter Your Name" />

            <input type="email" placeholder="Enter Your Email" />

            <textarea
              rows="5"
              placeholder="Enter Your Message"
            ></textarea>

            <button>Send Message</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;