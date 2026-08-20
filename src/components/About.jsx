function About() {
  return (
    <section className="about-section" id="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-content">
        <figure className="profile-figure">
          <img
  src="/images/profile.png"
  alt="Portrait of Shamanth"/>
          <figcaption>
            Shamanth | Software Developer
          </figcaption>
        </figure>

        <div className="about-text">
          <p>
            I am a software developer with an interest in web
            development. I build websites that are accessible,
            reliable, well-designed and efficient.
          </p>

          <p>
            The most important part is that I genuinely enjoy
            building things with technology.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;