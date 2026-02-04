import "./Resume.css";

const Resume = () => {
  return (
    <section id="resume">
      <div className="section resume-section">
        <h2>Resume</h2>

        <p>
          You can view or download my resume using the options below.
        </p>

        <div className="resume-buttons">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="primary"
          >
            View Resume
          </a>

          <a href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
