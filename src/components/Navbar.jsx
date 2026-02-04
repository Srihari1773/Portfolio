import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">Srihari</h1>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
