import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  hideHeader?: boolean;
}

export default function PageLayout({ children, hideHeader = false }: PageLayoutProps) {
  return (
    <>
      {!hideHeader && <Header />}
      {children}
      <Footer />
    </>
  );
}
