import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative bg-cover bg-center text-white py-24 md:py-40" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1920&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-wider drop-shadow-lg">
          Black Friday <span className="text-maisnet-orange">Mais Net</span>
        </h1>
        <p className="mt-4 text-xl md:text-3xl font-bold text-yellow-300 drop-shadow-md">
          50% DE DESCONTO NAS 3 PRIMEIRAS MENSALIDADES!
        </p>
        <p className="mt-2 text-md md:text-lg max-w-2xl mx-auto">
          Aproveite a melhor oferta do ano para ter a ultravelocidade da fibra óptica na sua casa ou empresa. Conexão estável e suporte de verdade!
        </p>
        <div className="mt-8">
          <a href="#planos" className="bg-maisnet-orange text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-orange-500 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105">
            APROVEITE AGORA!
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
