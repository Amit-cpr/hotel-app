import { useEffect, useState } from "react";
import "./AboutUsStyles.css";
import AboutImage from "../../images/gujrati.jpeg";

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="about-section">
      <div className="about-container">
        <div className="about-image-column">
          <img src={AboutImage} alt="Delicious Indian cuisine" className="about-image" />
        </div>
        <div className="about-text-column">
          <h2 className={`about-title ${isVisible ? "fade-in" : ""}`}>About Us</h2>
          <p className={`about-text ${isVisible ? "slide-in" : ""}`}>
            Welcome to our restaurant, where we serve the finest Indian cuisine with authentic flavors 
            and traditional recipes passed down through generations.
          </p>
          <p className={`about-text ${isVisible ? "slide-in delay-1" : ""}`}>
            Our chefs use only the freshest ingredients to create dishes that celebrate the rich 
            culinary heritage of India. From aromatic curries to crispy dosas, every meal is 
            prepared with love and attention to detail.
          </p>
          <p className={`about-text ${isVisible ? "slide-in delay-2" : ""}`}>
            We believe in providing not just food, but an experience that brings families and 
            friends together. Come visit us and taste the difference that passion makes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;