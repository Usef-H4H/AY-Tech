import { FaLinkedin, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const FooterSection = () => {
  return (
    <footer className="footer">
      <div className="footer__container">

        {/* Logo */}
        <div className="footer__col footer__logo">
          <div className="footer-logo-box">
            <img src="/logo1.png" alt="AY-TEK logo" />
          </div>
          <p className="footer__desc">
            AY-TEK Digital Solutions — where innovation meets luxury.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h3 className="footer__title">Quick Links</h3>
          <ul className="footer__links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Who We Are</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Let's Talk</a></li>
          </ul>
        </div>

        {/* Team Members */}
        <div className="footer__col">
          <h3 className="footer__title">Our Team</h3>
          <ul className="footer__links">
            <li>Youssef — Full Stack Dev</li>
            <li>Adam — UI / UX</li>
            <li>Sarah — Project Manager</li>
            <li>Karim — Backend Engineer</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer__col">
          <h3 className="footer__title">Contact</h3>
          <ul className="footer__contact">
            <li>
              <FaPhoneAlt /> <span>+212 6 12 34 56 78</span>
            </li>
            <li>
              <FiMail /> <span>contact@ay-tek.com</span>
            </li>
            <li>
              <FaMapMarkerAlt /> <span>Rabat, Morocco</span>
            </li>
          </ul>

          {/* Social Media */}
          <div className="footer__social">
            <a href="#">
              <FaLinkedin />
            </a>
            <a href="#">
              <FaLinkedin />
            </a>
            <a href="#">
              <FaLinkedin />
            </a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer__bottom">
        © {new Date().getFullYear()} AY-TEK Digital Solutions — All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
