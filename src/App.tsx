import React, { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import HomePage from 'pages/home/HomePage';
import NotFoundPage from 'pages/not-found/NotFoundPage';
import SnakePage from 'pages/snake/SnakePage';
import GamesPage from 'pages/games/GamesPage';
import OmscsPage from 'pages/omscs/OmscsPage';
import ProjectsPage from 'pages/projects/ProjectsPage';
import ToolsPage from 'pages/tools/ToolsPage';
import RuProjectsPage from 'pages/ru-projects/RuProjectsPage';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const redirectPath = sessionStorage.getItem('redirect');
    if (redirectPath && redirectPath !== location.pathname) {
      sessionStorage.removeItem('redirect');
      navigate(redirectPath, { replace: true });
    }

    fetch('https://api.namanbajaj.com/')
      .then((response) => response.json())
      .then((data) => {
        if (data.message && data.message === 'Server running') {
          console.log('Connected to backend');
        }
      });
  }, [navigate, location]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games" element={<GamesPage />} />
      <Route path="/snake" element={<SnakePage />} />
      <Route path="/omscs" element={<OmscsPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/tools" element={<ToolsPage />} />
      <Route path="/ruprojects" element={<RuProjectsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
