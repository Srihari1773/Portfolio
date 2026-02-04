import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact">
      <div className="section contact-section">
        <h2 className="text-center">Get In Touch</h2>

        <p className="contact-subtitle">
          I'm open to frontend roles, freelance projects, and collaborations.
        </p>

        <div className="contact-cards">
          {/* Gmail */}
          <div className="contact-card">
            <h3>Gmail</h3>
            <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sriharimamillapalli963@gmail.com"
  target="_blank"
  
>
  Send Email via Gmail
</a>
          </div>

          {/* LinkedIn */}
          <div className="contact-card">
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/sriharimamillapalli1/"
              target="_blank"
              
            >
              linkedin.com/in/yourprofile
            </a>
          </div>

          {/* GitHub */}
          <div className="contact-card">
            <h3>GitHub</h3>
            <a
              href="https://github.com/Srihari1773"
              target="_blank"
              
            >
              github.com/yourusername
            </a>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default Contact;