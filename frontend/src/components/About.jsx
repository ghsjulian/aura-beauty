import React from "react";

const About = () => {
    return (
        <section id="about" className="about-section">
            <h2 className="section-title">Who We Are?</h2>
            <div className="about-content">
                <div className="about-text">
                    <h2>Discover Aura Beauty Studio</h2>
                    <p>
                        Founded in the heart of Sylhet, Aura Beauty Studio is
                        more than a beauty parlor — it's a sanctuary dedicated
                        to enhancing your natural radiance with modern
                        techniques and personalized attention.
                    </p>
                    <p>
                        Our team of certified artists and skincare specialists
                        combines creativity, precision, and the latest trends to
                        deliver transformative experiences. Whether it's your
                        wedding day, a special event, or simply self-care time,
                        we help you feel confident and beautiful.
                    </p>
                    <p>
                        We believe beauty is about feeling your best — inside
                        and out.
                    </p>
                </div>
                <div className="about-image">
                    <img
                        src="./images/beauty-2.png"
                        alt="Professional makeup artist at work"
                    />
                </div>
            </div>
            <div className="values-grid">
                <div className="value-card">
                    <h3>Excellence</h3>
                    <p>
                        Premium products and meticulous attention to detail in
                        every service.
                    </p>
                </div>
                <div className="value-card">
                    <h3>Personalization</h3>
                    <p>
                        Tailored looks and treatments designed specifically for
                        you.
                    </p>
                </div>
                <div className="value-card">
                    <h3>Comfort</h3>
                    <p>
                        A relaxing, luxurious environment where you feel at
                        home.
                    </p>
                </div>
                <div className="value-card">
                    <h3>Innovation</h3>
                    <p>
                        Staying ahead with the latest beauty trends and
                        techniques.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
