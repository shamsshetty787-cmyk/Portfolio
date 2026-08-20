const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "C/C++",
  "Cloud Computing",
  "AI Tools",
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-item" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;