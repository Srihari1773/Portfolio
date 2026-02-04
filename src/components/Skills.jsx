import { useState } from "react";
import "./Skills.css";

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState("React JS");

  const skillContent = {
    'ReactJS':
      "Developed responsive single-page applications (SPA) using React JS and JSX with a component-based architecture.Built reusable functional components and managed data flow using props and useState.Handled side effects and lifecycle behavior using useEffect for API calls and dynamic updates.Implemented client-side routing using React Router for smooth navigation without page reloads.Integrated REST APIs using fetch / Axios and rendered dynamic data with proper error handling.Styled applications using CSS, Flexbox, and Grid, ensuring responsive and cross-browser compatibility.",
    JavaScript:
      " Strong understanding of JavaScript fundamentals including variables, data types, and operators.Implemented functions, loops, and conditional statements to handle application logic.Worked with arrays and objects for data storage and manipulation.Used DOM manipulation to dynamically update web page content.Handled user interactions using JavaScript events. knowledge of ES6 features such as arrow functions, spread operator, and template literals.",
    HTML:
      "Good knowledge of HTML5 semantic elements for structured web pages.Built clean and accessible page layouts using header, section, article, and footer tags.Implemented forms and input elements with proper validation attributes.Used links, images, lists, and tables to create user-friendly content.Ensured proper document structure using doctype, meta tags, and title.",
    CSS:
      "Styled web pages using CSS3 with a focus on clean and responsive design.Used Flexbox and CSS Grid for modern layout creation.Applied media queries to ensure responsiveness across devices.Used transitions and hover effects for improved user experience.Maintained reusable and organized styles using separate CSS files.",
    Git:
      "Used Git for version control to track code changes and manage project history.Worked with GitHub repositories for pushing, pulling, and collaborating on code.Performed basic Git operations such as clone, commit, branch, and merge."
  };

  const skills = Object.keys(skillContent);

  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>

      {/* Skill buttons */}
      <div className="skills-container">
        {skills.map((skill) => (
          <button
            key={skill}
            className={`skill-card ${
              activeSkill === skill ? "active" : ""
            }`}
            onClick={() => setActiveSkill(skill)}
          >
            {skill}
          </button>
        ))}
      </div>

      {/* Skill content */}
      <div className="skill-content">
        <h3>{activeSkill}</h3>
        <p>{skillContent[activeSkill]}</p>
      </div>
    </section>
  );
};

export default Skills;