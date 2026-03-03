import React from "react";

const Service = () => {
    return (
        <section id="service" className="services-section">
            <h2 className="section-title">Discover Our Services</h2>
            <div className="services-grid">
                <div className="service-card">
                    <div className="card-image">
                        <img src="./images/beauty-5.png" alt="Bridal makeup" />
                        <div className="card-overlay">
                            <span>Bridal</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Bridal Perfection</h3>
                        <p>
                            Timeless, long-wear makeup tailored to your features
                            and wedding theme — photos that last forever.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
                <div className="service-card">
                    <div className="card-image">
                        <img src="./images/beauty-9.png" alt="Luxury facial" />
                        <div className="card-overlay">
                            <span>Skincare</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Luminosity Facial</h3>
                        <p>
                            Deep hydration, brightening, and glow-boosting
                            treatment using premium actives for radiant skin.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
                <div className="service-card">
                    <div className="card-image">
                        <img src="./images/beauty-8.png" alt="Party makeup" />
                        <div className="card-overlay">
                            <span>Event Glam</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Event & Party Glamour</h3>
                        <p>
                            Bold, soft romantic, or editorial looks — perfect
                            for birthdays, parties, photoshoots & more.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
                <div className="service-card">
                    <div className="card-image">
                        <img src="./images/tools-1.png" alt="Makeup trial" />
                        <div className="card-overlay">
                            <span>Trial</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Makeup Trial Session</h3>
                        <p>
                            Personalized consultation & trial to finalize your
                            perfect look before the big day.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
                <div className="service-card">
                    <div className="card-image">
                        <img
                            src="./images/hero-3.jpeg"
                            alt="Eyelash extensions"
                        />
                        <div className="card-overlay">
                            <span>Lashes</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Lash Lift & Extensions</h3>
                        <p>
                            Classic, volume or hybrid lashes — open-eyed,
                            dramatic, natural-looking results.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
                <div className="service-card">
                    <div className="card-image">
                        <img
                            src="./images/tools-3.png"
                            alt="Special occasion"
                        />
                        <div className="card-overlay">
                            <span>Special</span>
                        </div>
                    </div>
                    <div className="card-content">
                        <h3>Special Occasion Styling</h3>
                        <p>
                            Full glam package: makeup + hair styling for
                            engagements, receptions & celebrations.
                        </p>
                        <a href="#contact" className="btn-book">
                            Book Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Service;
