import React from "react";

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <h2 className="section-title">Let's Connect Right Now</h2>
            <div className="contact-container">
                <div className="contact-info">
                    <h3>Visit Us</h3>
                    <p>
                        <strong>Aura Beauty Studio</strong>
                        <br />
                        Zindabazar, Sylhet
                        <br />
                        Bangladesh
                    </p>
                    <p>
                        <strong>Phone:</strong> +880 1712 345 678
                        <br />
                        <strong>Email:</strong> hello@aurabeauty.studio
                        <br />
                        <strong>Hours:</strong> 10:00 AM – 8:00 PM (Daily)
                    </p>
                    <h3 style={{ marginTop: "2.5rem" }}>Follow Us</h3>
                    <p>Instagram • Facebook • WhatsApp</p>
                </div>
                <div>
                    <form className="contact-form">
                        <input type="text" placeholder="Your Name" required />
                        <input type="email" placeholder="Your Email" required />
                        <input type="tel" placeholder="Phone Number" required />
                        <textarea
                            rows="6"
                            placeholder="Your Message / Service you're interested in..."
                            required
                        ></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
            <div className="map">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3629.123456789!2d91.866666!3d24.900000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375054d1bfffffffff%3A0x0!2sZindabazar%2C+Sylhet!5e0!3m2!1sen!2sbd!4v1234567890"
                    allowfullscreen=""
                    loading="lazy"
                ></iframe>
            </div>
        </section>
    );
};

export default Contact;
