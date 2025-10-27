import { useEffect, useState } from "react";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import "./CTAStyles.css";

const CTA = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles
    const particleArray = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 5,
      animationDuration: 3 + Math.random() * 4,
      size: 4 + Math.random() * 8
    }));
    setParticles(particleArray);
  }, []);

  return (
    <section className="cta-section">
      {/* Animated Particles Background */}
      <div className="particles-container">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.animationDelay}s`,
              animationDuration: `${particle.animationDuration}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`
            }}
          />
        ))}
      </div>

      {/* Floating Decorative Elements */}
      <div className="floating-element element-1">
        <Sparkles size={40} />
      </div>
      <div className="floating-element element-2">
        <Sparkles size={30} />
      </div>
      <div className="floating-element element-3">
        <Sparkles size={35} />
      </div>

      {/* Main CTA Content */}
      <div className="cta-content">
        <div className="cta-icon-wrapper">
          <Calendar size={60} className="cta-icon" />
        </div>
        
        <h2 className="cta-heading">Book Your Stay</h2>
        
        <p className="cta-description">
          Experience luxury and comfort like never before. Reserve your room today 
          and create unforgettable memories at our world-class hotel.
        </p>

        <div className="cta-features">
          <div className="cta-feature">
            <div className="feature-dot"></div>
            <span>Best Price Guarantee</span>
          </div>
          <div className="cta-feature">
            <div className="feature-dot"></div>
            <span>Instant Confirmation</span>
          </div>
          <div className="cta-feature">
            <div className="feature-dot"></div>
            <span>24/7 Support</span>
          </div>
        </div>

        <button className="cta-button">
          <span>Reserve Now</span>
          <ArrowRight size={20} className="button-icon" />
          <div className="button-glow"></div>
        </button>

        <p className="cta-note">
          Special offers available for early bookings
        </p>
      </div>
    </section>
  );
};

export default CTA;