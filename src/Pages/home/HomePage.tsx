import React from 'react';
import PageLayout from 'components/PageLayout';
import WelcomeSection from './welcome/WelcomeSection';
import AboutSection from './about/AboutSection';
import ExperienceSection from './experience/ExperienceSection';
import CertificationsSection from './certifications/CertificationsSection';
import ContactSection from './contact/ContactSection';

export default function HomePage() {
  return (
    <PageLayout>
      <WelcomeSection />
      <AboutSection />
      <ExperienceSection />
      <CertificationsSection />
      <ContactSection />
    </PageLayout>
  );
}
