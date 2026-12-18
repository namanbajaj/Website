import React from 'react';
import { CertificationModel } from './certificationsData';

interface CertificationCardProps {
  certification: CertificationModel;
}

export default function CertificationCard({ certification }: CertificationCardProps) {
  const { title, company, date, link } = certification;

  return (
    <div className="surface-card certification-item">
      <h2 className="card-title">{title}</h2>
      <h3 className="card-icon">{company}</h3>
      <div className="certification-footer">
        <h5 className="certification-date">{date}</h5>
        <a
          className="btn certification-btn"
          href={link}
          target="_blank"
          rel="noreferrer"
        >
          View Certificate
        </a>
      </div>
    </div>
  );
}
