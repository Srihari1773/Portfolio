import "./About.css";

const About = () => {
  return (
    <section id="about">
      <div className="section">
        <h2>About Me</h2>

        <div className="about-content">
          <p>
            I am a passionate Frontend Developer with strong skills in React JS, JavaScript, HTML, and CSS, focused on building responsive and user-friendly web applications. I enjoy creating clean, modern interfaces using component-based development and best coding practices. I have experience developing real-world projects that strengthen my problem-solving and technical abilities. I am a quick learner who is always eager to explore new technologies and improve my skills. My goal is to grow as a professional developer and contribute to innovative and impactful software solutions.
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
