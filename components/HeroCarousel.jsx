"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    tag: "CONTINUOUS LEARNING",
    title: "Curiosity is part of the journey.",
    description:
      "Building on professional experience while exploring technology, web development, and new creative tools.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85",
    alt: "Laptop displaying code on a bright, tidy desk",
  },
  {
    tag: "TEAMWORK & SERVICE",
    title: "Good work starts with people.",
    description:
      "A career shaped by customer support, communication, teamwork, and a commitment to quality.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85",
    alt: "Colleagues working together around a table",
  },
  {
    tag: "CREATIVE WORKSPACE",
    title: "Make room for the next idea.",
    description:
      "An interest in digital tools, design, and practical skills that support growth and problem solving.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
    alt: "A bright modern office and collaborative workspace",
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    // Choose a different starting slide when the page first loads.
    setActiveSlide(Math.floor(Math.random() * slides.length));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  function showPrevious() {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setActiveSlide((current) => (current + 1) % slides.length);
  }

  const slide = slides[activeSlide];

  return (
    <section className="carousel-section" aria-label="Featured images">
      <div className="section-heading carousel-heading">
        <div>
          <p className="eyebrow">A GLIMPSE INTO MY WORLD</p>
          <h2 className="section-title">Always learning. Always moving forward.</h2>
        </div>
        <p className="section-intro">
          A few things that inspire the next chapter: technology, collaboration, and creativity.
        </p>
      </div>

      <div className="hero-carousel">
        <div
          className="carousel-photo"
          role="img"
          aria-label={slide.alt}
          style={{ backgroundImage: `url("${slide.image}")` }}
        />
        <div className="carousel-shade" />
        <div className="carousel-copy" key={activeSlide}>
          <p className="carousel-tag">{slide.tag}</p>
          <h3>{slide.title}</h3>
          <p>{slide.description}</p>
        </div>

        <div className="carousel-controls">
          <button type="button" onClick={showPrevious} aria-label="Previous image">
            ←
          </button>
          <div className="carousel-dots" aria-label="Choose carousel image">
            {slides.map((item, index) => (
              <button
                key={item.tag}
                type="button"
                className={index === activeSlide ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === activeSlide}
              />
            ))}
          </div>
          <button type="button" onClick={showNext} aria-label="Next image">
            →
          </button>
        </div>
      </div>
      <p className="image-note">Featured photography is loaded from Unsplash and requires an internet connection.</p>
    </section>
  );
}
