import React from "react";

import './header.css'

import { Link } from "react-router-dom";

import { data } from './data';

export default function Header() {
  return (
    <div className="page-header">
      {data.map((item) => {
        return <div className="header-item" key={item.link}>
          <Link to={item.link} className="header-link">
            <div>{item.icon}</div>
            <div>{item.text}</div>
          </Link>
        </div>
      })}
    </div>
  );
}