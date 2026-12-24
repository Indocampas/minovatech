
import { useState, useEffect } from 'react';
import { steps } from '../data/content';
import './process.css';

import registrationImage from '../assets/application&register.png';
import screeningImage from '../assets/screening&select.png';
import trainingImage from '../assets/training.png';
import experienceImage from '../assets/practical.png';
import evaluationImage from '../assets/performance.png';
import careerImage from '../assets/career.png';

const processTitles = [
  'Registration & Application',
  'Screening & Selection',
  'Training & Guidance',
  'Practical Experience',
  'Performance Evaluation',
  'Career Growth & Certification'
];

const processImages = [
  registrationImage,
  screeningImage,
  trainingImage,
  experienceImage,
  evaluationImage,
  careerImage
];

export default function Process() {
  const totalSteps = Math.min(steps.length, 6);

  const getVisibleCount = () => {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const maxIndex = Math.max(0, totalSteps - visibleCount);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const nextSlide = () => {
    setActiveIndex((prev) => (
      prev >= maxIndex ? 0 : prev + 1
    ));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (
      prev <= 0 ? maxIndex : prev - 1
    ));
  };

  return (
    <section id="process" className="process-section">
      <div className="wrap">

       
        <div className="process-header">
          <span className="process-label">
            OUR WORKING PROCESS
          </span>

          <h2>
            From First Contact to <span>Success</span>
          </h2>

          <p>
            We follow a simple, transparent and effective
            process to understand your needs and deliver
            the right business solutions.
          </p>
        </div>

        
        <div className="process-carousel">

          <button
            className="carousel-arrow prev-arrow"
            onClick={prevSlide}
            aria-label="Previous steps"
            type="button"
          >
            &#10094;
          </button>

          <div className="process-carousel-window">
            <div
              className="process-carousel-track"
              style={{
                width: `${(totalSteps / visibleCount) * 100}%`,
                transform: `translateX(-${(activeIndex / totalSteps) * 100}%)`
              }}
            >
              {steps.slice(0, 6).map((step, index) => (
                <div
                  className="process-slide"
                  key={index}
                  style={{
                    flex: `0 0 ${100 / totalSteps}%`
                  }}
                >
                  <div className="process-card">

                    <div className="process-image">
                      <img
                        src={processImages[index]}
                        alt={processTitles[index]}
                        loading="lazy"
                      />

                      <span className="process-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="process-content">

                      <span className="process-step">
                        STEP {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3>{processTitles[index]}</h3>

                      <p>{step.text}</p>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="carousel-arrow next-arrow"
            onClick={nextSlide}
            aria-label="Next steps"
            type="button"
          >
            &#10095;
          </button>

        </div>

        
        <div className="process-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`process-dot ${
                activeIndex === index ? 'active' : ''
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="process-footer">
          <h3>Ready to start your journey with us?</h3>

          <p>
            Let's build something successful together.
          </p>

          <a href="#contact" className="process-btn">
            Get Started →
          </a>
        </div>

      </div>
    </section>
  );
}
