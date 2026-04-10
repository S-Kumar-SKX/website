import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <section>
          <p className="footer-kicker">Redstone Public School</p>
          <h2>Ambition, discipline, and modern learning.</h2>
          <p>
            A modern school website for students, parents, and faculty, designed to
            grow with notices, admissions, and communication features.
          </p>
        </section>
        <section>
          <p className="footer-kicker">Explore</p>
          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/academics">Academics</Link>
            <Link to="/admissions">Admissions</Link>
            <Link to="/notices">Notices</Link>
          </div>
        </section>
        <section>
          <p className="footer-kicker">Contact</p>
          <p>123 Scholar Avenue, Knowledge City</p>
          <p>+91 98765 43210</p>
          <p>info@redstonepublicschool.edu</p>
        </section>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Redstone Public School. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
