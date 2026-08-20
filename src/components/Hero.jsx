function Hero() {
  return (
    <section className="hero-section" id="hero">
      <h1 className="hero-title">
        Hi, I am <span>Shamanth</span>
      </h1>

      <p className="tagline">
        I build good and efficient websites
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View My Work
        </a>

        <a href="#contact" className="btn btn-secondary">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;