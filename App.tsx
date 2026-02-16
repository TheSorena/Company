

import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { ContactForm } from './components/ContactForm';
import { SmartConsultation } from './components/SmartConsultation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Services } from './components/Services'; // New Component
import { Projects } from './components/Projects'; // New Component
import { HamburgerMenu } from './components/HamburgerMenu'; // New Component

const App: React.FC = () => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // New state for mobile menu

  const closeAllModals = () => {
    setIsConsultationOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="app-container">
      <Navbar 
        onConsultationClick={() => {
          setIsConsultationOpen(true);
          setIsMobileMenuOpen(false); // Close mobile menu if open
        }} 
        onToggleMenu={() => setIsMobileMenuOpen(prev => !prev)}
        isMenuOpen={isMobileMenuOpen}
      />
      
      <main className="flex-grow">
        <Hero onConsultationClick={() => {
          setIsConsultationOpen(true);
          setIsMobileMenuOpen(false); // Close mobile menu if open
        }} />
        
        {/* Statistics Section */}
        <div className="stats-section">
          <div className="stats-grid">
            {[
              { val: '+۱۵۰', label: 'پروژه موفق' },
              { val: '+۲۰', label: 'جایزه معماری' },
              { val: '+۱۸', label: 'سال تجربه' },
              { val: '۱۰۰٪', label: 'رضایت کارفرما' },
            ].map((stat, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value">{stat.val}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <Services /> {/* New Services Section */}

        <Projects /> {/* New Projects Section */}

        <div id="contact" className="contact-section">
          <div className="section-header">
            <h2 className="section-title">
              آغاز یک <span className="orange-text">شاهکار</span>
            </h2>
            <div className="section-divider"></div>
            <p className="section-description">
              تیم متخصص ما آماده است تا ایده‌های بلندپروازانه شما را با مهندسی فراتر از انتظار به واقعیت تبدیل کند.
            </p>
          </div>
          <ContactForm />
        </div>
      </main>

      <Footer />

      {isConsultationOpen && (
        <SmartConsultation onClose={closeAllModals} />
      )}

      <HamburgerMenu 
        isOpen={isMobileMenuOpen} 
        onClose={closeAllModals} 
        onConsultationClick={() => {
          setIsConsultationOpen(true);
          setIsMobileMenuOpen(false);
        }} 
      />
    </div>
  );
};

export default App;
