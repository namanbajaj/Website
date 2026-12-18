import React from 'react';
import ScrollAnimation from 'react-animate-on-scroll';
import {
  AiOutlineMail,
  AiOutlinePhone,
  AiOutlineMessage,
  AiOutlineLinkedin,
} from 'react-icons/ai';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section id="contact">
      <ScrollAnimation
        animateIn="animate__animated animate__fadeInLeft"
        duration={1}
        animateOnce={true}
      >
        <div className="section-header">
          <h1>Contact Me</h1>
        </div>
      </ScrollAnimation>

      <ScrollAnimation
        animateIn="animate__animated animate__fadeIn"
        duration={1}
        animateOnce={true}
      >
        <div className="contact-options">
          <article className="surface-card contact-option">
            <AiOutlineMail className="contact-icon" />
            <h4>Email</h4>
            <h5>namanbajaj05@gmail.com</h5>
            <a href="mailto:namanbajaj05@gmail.com">Send an email</a>
          </article>

          <article className="surface-card contact-option">
            <AiOutlineMessage className="contact-icon" />
            <AiOutlinePhone className="contact-icon" />
            <h4>Phone Number</h4>
            <h5>1-201-408-7000</h5>
            <a href="tel:12014087000">Call&emsp;</a>
            <a href="sms:12014087000">Text</a>
          </article>

          <article className="surface-card contact-option">
            <AiOutlineLinkedin className="contact-icon" />
            <h4>LinkedIn</h4>
            <a
              href="https://www.linkedin.com/in/namanbajaj"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
          </article>
        </div>
      </ScrollAnimation>
    </section>
  );
}
