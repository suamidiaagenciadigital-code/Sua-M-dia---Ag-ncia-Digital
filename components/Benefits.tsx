import React from 'react';
import { WifiIcon, ShieldCheckIcon, ChatBubbleLeftRightIcon, CloudArrowDownIcon } from './icons/HeroIcons';

const BenefitItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="text-center p-4">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-maisnet-blue/10 text-maisnet-blue mx-auto mb-4">
            {icon}
        </div>
        <h4 className="text-lg font-bold text-maisnet-dark">{title}</h4>
        <p className="mt-1 text-gray-600">{description}</p>
    </div>
);

const Benefits: React.FC = () => {
  return (
    <section id="vantagens" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-maisnet-dark">Vantagens de ser Mais Net Fibra</h2>
          <p className="mt-4 text-lg text-gray-600">Mais que velocidade, uma experiência de conexão completa.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <BenefitItem 
            icon={<WifiIcon className="h-8 w-8" />}
            title="Ultravelocidade"
            description="Navegue, assista e jogue com a máxima performance da fibra óptica."
          />
          <BenefitItem 
            icon={<ShieldCheckIcon className="h-8 w-8" />}
            title="Conexão Estável"
            description="Sinal limpo e sem quedas, mesmo nos momentos de maior uso."
          />
          <BenefitItem 
            icon={<ChatBubbleLeftRightIcon className="h-8 w-8" />}
            title="Suporte 24h"
            description="Nossa equipe está sempre pronta para te ajudar, a qualquer hora do dia."
          />
          <BenefitItem 
            icon={<CloudArrowDownIcon className="h-8 w-8" />}
            title="Instalação Grátis"
            description="Adesão ao plano com instalação gratuita, sujeito à viabilidade técnica."
          />
        </div>
      </div>
    </section>
  );
};

export default Benefits;