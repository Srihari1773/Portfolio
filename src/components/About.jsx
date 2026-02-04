import "./About.css";

const About = () => {
  return (
    <section id="about">
      <div className="section">
        <h2>About Me</h2>

        <div className="about-content">
          <p>
            I am a passionate Frontend Developer with strong knowledge of
            React.js, JavaScript, HTML, and CSS. I focus on building clean,
            responsive, and user-friendly web applications with modern UI
            design.
          </p>

          <div className="about-highlights">
            <div className="about-box">
              <h3>Frontend Development</h3>
              <p>React, JavaScript, HTML5, CSS3</p>
            </div>

            <div className="about-box">
              <h3>Tools & Workflow</h3>
              <p>Git, GitHub, VS Code, Responsive Design</p>
            </div>

            <div className="about-box">
              <h3>Problem Solving</h3>
              <p>Clean code, debugging, performance optimization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
