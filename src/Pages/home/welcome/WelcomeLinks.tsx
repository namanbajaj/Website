import React from 'react';
import Resume from 'assets/welcome/Resume___Naman_Bajaj.pdf';

export default function WelcomeLinks() {
  return (
    <div className="welcome-links">
      <a href={Resume} download className="btn">
        Download Resume
      </a>
      <a href="#contact" className="btn">
        Contact Me
      </a>
    </div>
  );
}
