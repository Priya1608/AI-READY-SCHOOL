import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Build Your Future with <span>AI 🚀</span>
        </h1>

        <p>
          Master Artificial Intelligence, Machine Learning, and real-world
          projects with industry-ready skills.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Watch Demo</button>
        </div>
      </div>

      <div className="hero-image">
        <div className="circle"></div>
        <div className="floating-card">🤖 AI</div>
        <div className="floating-card card2">📊 ML</div>
      </div>
    </section>
  );
}

export default Hero;