import React from 'react';
import { TagIcon, CalendarDaysIcon, ClockIcon } from './icons/HeroIcons';

const DetailCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex justify-center items-center mb-4 text-maisnet-orange">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-maisnet-blue">{title}</h3>
        <p className="mt-2 text-gray-600">{description}</p>
    </div>
);


const OfferDetails: React.FC = () => {
    return (
        <section className="bg-gray-100 py-16">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    <DetailCard 
                        icon={<TagIcon className="h-12 w-12" />}
                        title="50% de Desconto"
                        description="Garanta metade do preço nas três primeiras mensalidades e economize de verdade."
                    />
                    <DetailCard 
                        icon={<CalendarDaysIcon className="h-12 w-12" />}
                        title="Durante 3 Meses"
                        description="O benefício é válido por um trimestre inteiro para você curtir sem preocupações."
                    />
                    <DetailCard 
                        icon={<ClockIcon className="h-12 w-12" />}
                        title="Oferta Limitada"
                        description="Válida para contratações realizadas entre 15/11/2025 e 30/11/2025."
                    />
                </div>
            </div>
        </section>
    )
}

export default OfferDetails;