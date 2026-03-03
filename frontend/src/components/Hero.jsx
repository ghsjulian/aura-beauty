import React, { useState, useEffect, useRef } from "react";

const slidesData = [
    {
        src: "./images/beauty-7.png",
        alt: "Beauty studio",
        title: "Discover Your Glow",
        description: "Modern beauty crafted with passion and precision"
    },
    {
        src: "./images/beauty-1.png",
        alt: "Makeup artist",
        title: "Artistry in Motion",
        description: "Every look tells a story — let us create yours"
    },
    {
        src: "./images/beauty-2.png",
        alt: "Bridal preparation",
        title: "Your Moment to Shine",
        description: "Timeless elegance for your most special day"
    },
    {
        src: "./images/beauty-3.png",
        alt: "Luxury facial",
        title: "Radiant Skin Awaits",
        description: "Advanced care for that lit-from-within glow"
    },
    {
        src: "./images/beauty-4.png",
        alt: "Awesome Facial",
        title: "Radiant Skin Awaits",
        description: "Advanced care for that lit-from-within glow"
    }
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);
    const intervalRef = useRef(null);

    const totalSlides = slidesData.length;

    // Go to specific slide
    const goToSlide = index => {
        setCurrentIndex(prev => (index + totalSlides) % totalSlides);
    };

    // Next & Previous
    const nextSlide = () => goToSlide(currentIndex + 1);
    const prevSlide = () => goToSlide(currentIndex - 1);

    // Auto slide
    useEffect(() => {
        if (isPaused) {
            clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(nextSlide, 5000);

        return () => clearInterval(intervalRef.current);
    }, [currentIndex, isPaused]);

    // Touch swipe support
    const handleTouchStart = e => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = e => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        const diff = touchStartX.current - touchEndX.current;

        if (Math.abs(diff) > 60) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    };

    return (
        <div
        id="home"
            className="carousel-wrapper"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div className="carousel">
                <div
                    className="slides"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {slidesData.map((slide, index) => (
                        <div
                            key={index}
                            className={`slide ${index === currentIndex ? "active" : ""}`}
                        >
                            <img src={slide.src} alt={slide.alt} />
                            <div className="slide-content">
                                <h2>{slide.title}</h2>
                                <p>{slide.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="carousel-btn prev" onClick={prevSlide}>
                    ←
                </button>
                <button className="carousel-btn next" onClick={nextSlide}>
                    →
                </button>

                <div className="dots">
                    {slidesData.map((_, index) => (
                        <div
                            key={index}
                            className={`dot ${index === currentIndex ? "active" : ""}`}
                            onClick={() => goToSlide(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Hero;
