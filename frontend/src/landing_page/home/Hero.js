import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img
          src="media/images/homeHero.png"
          alt="hero-img"
          className="mb-5"
        ></img>
        <h1 className="mt-5 fs-3 mb-3">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
        <Link to="/signup"><button className="signup-btn mt-2">Sign up for free</button></Link>
      </div>
    </div>
  );
}

export default Hero;
