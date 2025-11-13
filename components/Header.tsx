import React from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center">
        <span className="text-3xl md:text-4xl font-black text-maisnet-blue tracking-tighter">MAIS</span>
        <span className="text-3xl md:text-4xl font-black text-maisnet-orange tracking-tighter">NET</span>
        <div className="ml-2">
            <div className="text-xs font-semibold text-gray-500 tracking-wider leading-tight">FIBRA</div>
            <div className="text-xs font-semibold text-gray-500 tracking-wider leading-tight -mt-1">ÓPTICA</div>
        </div>
    </div>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Logo />
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#planos" className="text-gray-600 hover:text-maisnet-blue transition-colors duration-300 font-medium">Planos</a>
          <a href="#vantagens" className="text-gray-600 hover:text-maisnet-blue transition-colors duration-300 font-medium">Vantagens</a>
          <a href="#" className="text-gray-600 hover:text-maisnet-blue transition-colors duration-300 font-medium">Contato</a>
        </nav>
        <a href="#planos" className="bg-maisnet-orange text-white font-bold py-2 px-6 rounded-full hover:bg-orange-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          Contratar Agora
        </a>
      </div>
    </header>
  );
};

export default Header;