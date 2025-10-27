import { Bed, Utensils, Sparkles, Headphones, Wifi, Car } from "lucide-react";
import ServiceCard from "./ServiceCard";
import "./ServicesStyles.css";

const Services = () => {
  const services = [
    {
      icon: Bed,
      title: "Luxury Accommodation",
      description: "Experience world-class comfort in our elegantly designed rooms and suites with modern amenities and stunning views."
    },
    {
      icon: Utensils,
      title: "Fine Dining",
      description: "Savor exquisite cuisines prepared by award-winning chefs in our multiple restaurants offering diverse culinary experiences."
    },
    {
      icon: Sparkles,
      title: "Spa & Wellness",
      description: "Rejuvenate your mind and body with our premium spa treatments, fitness center, and wellness programs."
    },
    {
      icon: Headphones,
      title: "Concierge Services",
      description: "Our dedicated team is available 24/7 to assist with reservations, tours, and any special requests to make your stay memorable."
    },
    {
      icon: Wifi,
      title: "High-Speed Internet",
      description: "Stay connected with complimentary high-speed WiFi throughout the property for both business and leisure needs."
    },
    {
      icon: Car,
      title: "Valet & Transportation",
      description: "Enjoy hassle-free parking with our valet service and premium transportation options for airport transfers and city tours."
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <h2 className="services-heading">Our Services</h2>
        <p className="services-subheading">
          Discover the exceptional amenities and services that make your stay unforgettable
        </p>
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              index={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;