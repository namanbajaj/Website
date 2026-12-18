import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from 'components/PageLayout';
import './SnakePage.css';

export default function SnakePage() {
  return (
    <PageLayout>
      <div className="snake-page">
        <h1 className="snake-error">1300px width required</h1>
        <div className="snake-container">
          <h1>Snake built in raylib</h1>
          <h2>Fullscreen recommended</h2>
          <iframe
            src="https://namanbajaj.github.io/GameServer/Snake/snake.html"
            title="snake"
            height="1000px"
            width="1300px"
            allowFullScreen={true}
            scrolling="no"
          />
          <div className="snake-nav-btns">
            <Link to="/" className="btn">
              Home
            </Link>
            <Link to="/games" className="btn">
              Games
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
