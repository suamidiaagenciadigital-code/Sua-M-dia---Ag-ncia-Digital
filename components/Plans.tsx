import React, { useState } from 'react';
import { CheckIcon } from './icons/HeroIcons';

interface PlanCardProps {
    speed: number | string;
    price: number;
    promoPrice: number;
    features: string[];
    isPopular?: boolean;
    isBusiness?: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ speed, price, promoPrice, features, isPopular = false }) => (
    <div className={`border rounded-xl shadow-lg p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 ${isPopular ? 'border-maisnet-orange bg-blue-50' : 'border-gray-200 bg-white'}`}>
        {isPopular && (
            <div className="absolute top-0 right-0 bg-maisnet-orange text-white text-xs font-bold px-8 py-1 transform translate-x-1/4 rotate-45 translate-y-1/2">
                POPULAR
            </div>
        )}
        <h3 className="text-2xl font-bold text-maisnet-blue">{speed} {typeof speed === 'number' ? 'MEGA' : ''}</h3>
        
        <div className="my-8">
            <span className="text-xl font-medium text-gray-400 line-through">R$ {price.toFixed(2).replace('.', ',')}</span>
            <div className="flex items-baseline mt-1">
                <span className="text-5xl font-extrabold text-maisnet-dark">R$ {promoPrice.toFixed(2).replace('.', ',')}</span>
                <span className="ml-2 text-lg text-gray-600">/mês</span>
            </div>
            <p className="text-sm font-semibold text-maisnet-orange">nos 3 primeiros meses</p>
        </div>

        <ul className="space-y-3 text-gray-700 mb-8 flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <CheckIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        <a href="#" className={`w-full text-center font-bold py-3 rounded-lg transition-colors duration-300 mt-auto ${isPopular ? 'bg-maisnet-orange text-white hover:bg-orange-500' : 'bg-maisnet-blue text-white hover:bg-blue-700'}`}>
            Contratar Plano
        </a>
    </div>
);


const Plans: React.FC = () => {
    const [activeTab, setActiveTab] = useState('residential');

    const residentialPlans = [
        { speed: 150, price: 79.99, features: ["Ideal para redes sociais e vídeos", "Wi-Fi Grátis", "Suporte Técnico"] },
        { speed: 550, price: 99.99, features: ["Equipamento no mútuo", "Watch Brasil com mais de 20 mil horas de conteúdo", "Canais de TV inclusos"], isPopular: true },
        { speed: 600, price: 129.99, features: ["Equipamento no mútuo", "Watch Brasil + Canais de TV", "Paramount+ incluso"] },
        { speed: '1 GIGA', price: 209.99, features: ["Equipamento no mútuo", "Watch Brasil + Canais de TV", "Paramount+ e HBO Max inclusos"] }
    ];

    const businessPlans = [
        { speed: 550, price: 129.99, features: ["Equipamento no mútuo", "Download 100% e Upload 50%", "Ideal para pequenas e médias empresas", "Sem IP fixo"] },
        { speed: 700, price: 199.99, features: ["Equipamento no mútuo", "Download 100% e Upload 50%", "Perfeito para operações críticas", "IP fixo incluso"], isPopular: true }
    ];

    const plansToShow = activeTab === 'residential' ? residentialPlans : businessPlans;

  return (
    <section id="planos" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-maisnet-dark">Escolha o plano perfeito para você</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Com a Black Friday Mais Net, a ultravelocidade que você sempre quis cabe no seu bolso.</p>
        </div>

        <div className="flex justify-center mb-10">
            <div className="flex border-2 border-maisnet-blue rounded-full p-1">
                <button 
                    onClick={() => setActiveTab('residential')}
                    className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${activeTab === 'residential' ? 'bg-maisnet-blue text-white' : 'text-maisnet-blue'}`}
                >
                    Planos Residenciais
                </button>
                <button 
                    onClick={() => setActiveTab('business')}
                    className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${activeTab === 'business' ? 'bg-maisnet-blue text-white' : 'text-maisnet-blue'}`}
                >
                    Planos Empresariais
                </button>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plansToShow.map(plan => <PlanCard key={`${activeTab}-${plan.speed}`} {...plan} promoPrice={plan.price / 2} />)}
        </div>
      </div>
    </section>
  );
};

export default Plans;