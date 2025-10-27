import { Link } from "react-router-dom";
import Layout from "./../components/Layout/Layout";
import AboutUs from "../components/AboutUs/AboutUs";
import Services from "../components/Services/Services";
import CTA from "../components/CTA/CTA";
import Banner from "../images/banner.jpeg";
import "../styles/HomeStyles.css";

const Home = () => {
  return (
    <Layout>
      <div className="home" style={{ backgroundImage: `url(${Banner})` }}>
        <div className="headerContainer">
          <h1>Food Website</h1>
          <p>Best Food In India</p>
          <Link to="/menu">
            <button>ORDER NOW</button>
          </Link>
        </div>
      </div>
      <AboutUs />
      <Services />
      <CTA />
    </Layout>
  );
};

export default Home;
