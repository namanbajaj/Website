import React from 'react';
import { Link } from 'react-router-dom';
import { headerNavItems } from './headerData';
import './Header.css';

export default function Header() {
  return (
    <div className="page-header">
      {headerNavItems.map((item) => (
        <div className="header-item" key={item.link}>
          <Link to={item.link} className="header-link">
            <div>{item.icon}</div>
            <div>{item.text}</div>
          </Link>
        </div>
      ))}
    </div>
  );
}
