const projects = [
  {
    title: "Weather App",
    description: "Real-time weather dashboard",
    image: "/images/weather.webp",
    tags: ["React", "API"],
    demo: "#",
    github: "#",
  },
  {
    title: "Fitness App",
    description: "Workout and nutrition tracking app",
    image: "/images/fitness.png",
    tags: ["React", "API"],
    demo: "#",
    github: "#",
  },
];

function Projects() {
  return (
    <section className="project-section" id="projects">
      <h2 className="section-title">My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              src={project.image}
              alt={`${project.title} preview`}
            />

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-buttons">
                <a
                  href={project.demo}
                  className="button"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="button"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;