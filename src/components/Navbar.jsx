import { useState } from "react";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__container">
        {/* LOGO */}
        <div className="navbar__logo">
          <span className="ay">AY</span>
          <span className="tek">
            -TEK <span className="digital">DIGITAL SOLUTIONS</span>
          </span>
        </div>

        {/* LINKS */}
        <nav className={`navbar__links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("services")}>Services</button>
          <button onClick={() => scrollToSection("portfolio")}>Portfolio</button>
          <button onClick={() => scrollToSection("contact")} className="cta">
            Let’s Talk
          </button>
        </nav>

        {/* MOBILE MENU BTN */}
        <div
          className={`navbar__menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
