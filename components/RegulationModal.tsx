import React, { useState } from 'react';
import { ChevronDownIcon } from './icons/HeroIcons';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="flex justify-between items-center w-full py-4 text-left text-lg font-semibold text-maisnet-dark focus:outline-none"
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDownIcon className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
            <div className="pt-2 pb-4 text-gray-700 space-y-2">
              {children}
            </div>
        </div>
      </div>
    </div>
  );
};

const RegulationSection: React.FC = () => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Qual o período de validade da promoção Black Friday?',
      a: 'A promoção é válida para novas contratações realizadas entre 15 de Novembro de 2025 e 30 de Novembro de 2025.',
    },
    {
      q: 'Qual é o benefício da promoção?',
      a: 'Você ganha 50% de desconto no valor das 3 primeiras mensalidades em qualquer um dos planos de fibra óptica elegíveis. O desconto é aplicado automaticamente nas três primeiras faturas após a instalação.',
    },
    {
      q: 'Quem pode participar?',
      a: 'A promoção é destinada a novos clientes (pessoas físicas ou jurídicas) que contratarem um plano de internet Mais Net Fibra durante o período promocional. A participação está sujeita à viabilidade técnica no endereço de instalação.',
    },
    {
      q: 'Existem restrições ou quem não é elegível?',
      a: 'Sim. A promoção não se aplica a: clientes atuais que queiram fazer upgrade ou downgrade de plano; clientes com contratos ativos em período de fidelidade; clientes com qualquer pendência financeira junto à empresa; e clientes da categoria Rural.',
    },
    {
      q: 'A promoção exige um tempo mínimo de contrato (fidelidade)?',
      a: 'Sim. Para garantir o benefício da Black Friday, o cliente deverá assinar o contrato com um período de fidelidade mínimo de 12 (doze) meses.',
    },
    {
      q: 'Posso combinar esta oferta com outros descontos?',
      a: 'Não. A promoção Black Friday não é cumulativa com outras campanhas, descontos, convênios ou benefícios promocionais que possam estar em vigor.',
    },
  ];

  return (
    <section id="regulamento" className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-extrabold text-maisnet-dark">Regulamento da Promoção</h2>
                <p className="mt-4 text-lg text-gray-600">Tire suas dúvidas sobre a oferta Black Friday 2025.</p>
            </div>
            <div className="bg-white p-4 md:p-8 rounded-2xl shadow-lg">
                {faqs.map((faq, index) => (
                    <AccordionItem
                    key={index}
                    title={faq.q}
                    isOpen={openAccordion === index}
                    onClick={() => setOpenAccordion(openAccordion === index ? null : index)}
                    >
                    <p>{faq.a}</p>
                    </AccordionItem>
                ))}
            </div>
        </div>
    </section>
  );
};

export default RegulationSection;
