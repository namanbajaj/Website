import React from 'react';
import { BsLinkedin, BsGithub } from 'react-icons/bs';
import { FaAws } from 'react-icons/fa6';
import { IoLogoGooglePlaystore } from 'react-icons/io5';
import { SiMicrosoft } from 'react-icons/si';

export default function WelcomeSocials() {
  return (
    <div className="welcome-socials-row">
      <div className="welcome-socials">
        <a
          href="https://www.linkedin.com/in/namanbajaj"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsLinkedin />
        </a>
        <a
          href="https://github.com/namanbajaj"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BsGithub />
        </a>
      </div>
      <div className="welcome-socials">
        <a
          href="https://play.google.com/store/apps/dev?id=5692626467682406083"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IoLogoGooglePlaystore />
        </a>
      </div>
      <div className="welcome-socials">
        <a
          href="https://www.credly.com/users/naman-bajaj.87e15263"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaAws />
        </a>
        <a
          href="https://learn.microsoft.com/en-us/users/namanbajaj/transcript/vprw1sznqwrowl3?tab=credentials-tab"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiMicrosoft />
        </a>
      </div>
    </div>
  );
}
