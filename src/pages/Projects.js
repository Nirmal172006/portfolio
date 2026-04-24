function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Projects</h1>

      {/* Project 1 */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Sentiment Analysis Project (GitHub Project Board)</h2>
        <p>
          This project focuses on organizing and managing a sentiment analysis
          system using GitHub Projects. It includes planning, task tracking, and
          workflow management for building a machine learning-based sentiment
          classification system.
        </p>
        <p>
          <a
            href="https://github.com/Nirmal172006"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project Board
          </a>
        </p>
      </div>

      {/* Project 2 */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Personal Portfolio Website</h2>
        <p>
          A responsive personal portfolio website built using React. It showcases
          my profile, skills, and projects, and is designed for future internship
          and job opportunities.
        </p>
        <p>
          <a
            href="https://github.com/Nirmal172006"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub Profile
          </a>
        </p>
      </div>
    </div>
  );
}

export default Projects;