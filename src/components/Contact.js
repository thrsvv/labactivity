import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="container contact-container">
      <h2>Contact Me</h2>
      <p>
        I'm always open to discussing new projects or opportunities. Feel free to
        reach out!
      </p>
      <a href="mailto:your.email@example.com" className="btn">
        Email Me
      </a>
      <div className="social-links">
  {/* Add your real GitHub and LinkedIn links here */}
  <a href="https://github.com/thrsvv" target="_blank" rel="noopener noreferrer">
    GitHub
  </a>
  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
    LinkedIn
  </a>
</div>
    </div>
  );
}

export default Contact;