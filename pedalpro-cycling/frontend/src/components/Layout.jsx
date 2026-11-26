import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from './Chatbot';
import FloatingWhatsApp from './FloatingWhatsApp';
import RouteSeo from './RouteSeo';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return (
    <div className="min-h-screen bg-pedal-darkBg font-sans text-gray-100">
      <RouteSeo />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <Chatbot />
      <FloatingWhatsApp />
    </div>
  );
}
