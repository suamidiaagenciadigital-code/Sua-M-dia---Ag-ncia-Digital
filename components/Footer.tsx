import React from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center">
        <span className="text-3xl font-black text-white tracking-tighter">MAIS</span>
        <span className="text-3xl font-black text-maisnet-orange tracking-tighter">NET</span>
        <div className="ml-2">
            <div className="text-xs font-semibold text-gray-400 tracking-wider leading-tight">FIBRA</div>
            <div className="text-xs font-semibold text-gray-400 tracking-wider leading-tight -mt-1">ÓPTICA</div>
        </div>
    </div>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-maisnet-dark text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-gray-400">Conectando você às melhores ofertas e à internet mais rápida da região.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#planos" className="text-gray-400 hover:text-white transition-colors duration-300">Planos</a></li>
              <li><a href="#vantagens" className="text-gray-400 hover:text-white transition-colors duration-300">Vantagens</a></li>
              <li><a href="#regulamento" className="text-gray-400 hover:text-white transition-colors duration-300">Regulamento</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Fale Conosco</h4>
            <ul className="space-y-2 text-gray-400">
                <li>Email: contato@maisnetfibra.com</li>
                <li>Whatsapp: (99) 99999-9999</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Mais Net Tecnologia Integrada. Todos os direitos reservados.</p>
          <p>12.033.087/0001-82</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
