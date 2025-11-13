import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OfferDetails from './components/OfferDetails';
import Plans from './components/Plans';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import RegulationSection from './components/RegulationModal';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-maisnet-dark font-sans">
      <Header />
      <main>
        <Hero />
        <OfferDetails />
        <Plans />
        <Benefits />
        <RegulationSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
