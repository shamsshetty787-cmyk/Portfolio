function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        &copy; {year} Shamanth — Built with React, CSS and JavaScript
      </p>

      <nav className="footer-links">
        <a
          href="https://www.linkedin.com/in/shamsshetty787-cmyk"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/shamsshetty787-cmyk"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </nav>
    </footer>
  );
}

export default Footer;