import React, { useMemo } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import { Engine } from 'tsparticles-engine';
import ME from 'assets/welcome/me.jpg';
import WelcomeLinks from './WelcomeLinks';
import WelcomeSocials from './WelcomeSocials';
import { welcomeParticlesOptions } from './particlesConfig';
import './WelcomeSection.css';

export default function WelcomeSection() {
  const particlesInit = async (main: Engine) => {
    await loadSlim(main);
  };

  const options = useMemo(() => welcomeParticlesOptions, []);

  return (
    <header id="welcome" className="welcome-section">
      <Particles
        className="welcome-particles"
        init={particlesInit}
        options={options}
      />

      <div className="welcome-content">
        <h1>Naman Bajaj</h1>
        <h5>Infrastructure Engineer</h5>

        <WelcomeLinks />
        <WelcomeSocials />

        <div className="welcome-photo">
          <img src={ME} alt="Naman Bajaj" />
        </div>
      </div>
    </header>
  );
}
