import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="netflix-footer pt-5 pb-4">
      <Container>
        {/* Riga Icone Social */}
        <Row className="mb-3">
          <Col className="d-flex gap-3">
            <a href="#facebook" aria-label="Facebook" className="social-icon">
              <FaFacebook size={22} />
            </a>
            <a href="#instagram" aria-label="Instagram" className="social-icon">
              <FaInstagram size={22} />
            </a>
            <a href="#twitter" aria-label="Twitter" className="social-icon">
              <FaTwitter size={22} />
            </a>
            <a href="#youtube" aria-label="YouTube" className="social-icon">
              <FaYoutube size={22} />
            </a>
          </Col>
        </Row>

        {/* Griglia dei 4 blocchi di link */}
        <Row className="row-cols-2 row-cols-md-4 gy-2 mb-3">
          {/* Colonna 1 */}
          <Col>
            <ul className="list-unstyled footer-links">
              <li><a href="#audio-subtitles">Audio and Subtitles</a></li>
              <li><a href="#media-center">Media Center</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="#contact-us">Contact us</a></li>
            </ul>
          </Col>

          {/* Colonna 2 */}
          <Col>
            <ul className="list-unstyled footer-links">
              <li><a href="#audio-description">Audio Description</a></li>
              <li><a href="#investor-relations">Investor Relations</a></li>
              <li><a href="#legal-notices">Legal Notices</a></li>
            </ul>
          </Col>

          {/* Colonna 3 */}
          <Col>
            <ul className="list-unstyled footer-links">
              <li><a href="#help-center">Help Center</a></li>
              <li><a href="#jobs">Jobs</a></li>
              <li><a href="#cookie-preferences">Cookie Preferences</a></li>
            </ul>
          </Col>

          {/* Colonna 4 */}
          <Col>
            <ul className="list-unstyled footer-links">
              <li><a href="#gift-cards">Gift Cards</a></li>
              <li><a href="#terms-of-use">Terms of Use</a></li>
              <li><a href="#corporate-information">Corporate Information</a></li>
            </ul>
          </Col>
        </Row>

        {/* Bottone Service Code */}
        <Row className="mb-3">
          <Col>
            <Button
              variant="outline-secondary"
              size="sm"
              className="service-code-btn rounded-0"
            >
              Service Code
            </Button>
          </Col>
        </Row>

        {/* Copyright */}
        <Row>
          <Col>
            <p className="copyright-text mb-0">
              &copy; 1997-2026 Netflix, Inc.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;