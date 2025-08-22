import { useState } from 'react';
import Header from './components/Header';
import CatalogoPage from './pages/CatalogoPage';
import DetalhesPage from './pages/DetalhesPage';
import { BotaoWhatsAppFlutuante } from './components/BotaoWhatsApp';
import './App.css';

function App() {
  const [paginaAtual, setPaginaAtual] = useState('catalogo');
  const [joiaAtual, setJoiaAtual] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Navegação para detalhes da joia
  const handleViewDetails = (joia) => {
    setJoiaAtual(joia);
    setPaginaAtual('detalhes');
    // Scroll para o topo
    window.scrollTo(0, 0);
  };

  // Voltar para o catálogo
  const handleVoltar = () => {
    setPaginaAtual('catalogo');
    setJoiaAtual(null);
    // Scroll para o topo
    window.scrollTo(0, 0);
  };

  // Buscar joias
  const handleSearch = (query) => {
    setSearchQuery(query);
    // Se estiver na página de detalhes, voltar para o catálogo
    if (paginaAtual === 'detalhes') {
      setPaginaAtual('catalogo');
      setJoiaAtual(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Conteúdo Principal */}
      <main>
        {paginaAtual === 'catalogo' && (
          <CatalogoPage 
            onViewDetails={handleViewDetails}
            searchQuery={searchQuery}
          />
        )}
        
        {paginaAtual === 'detalhes' && joiaAtual && (
          <DetalhesPage 
            joiaId={joiaAtual.id}
            onVoltar={handleVoltar}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Informações da Empresa */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Joias Elegantes</h3>
              <p className="text-gray-300 mb-4">
                Especialistas em joias finas e exclusivas. 
                Qualidade e elegância em cada peça.
              </p>
              <div className="space-y-2 text-sm text-gray-300">
                <p>📍 Rua das Joias, 123 - Centro</p>
                <p>📞 (11) 99999-9999</p>
                <p>✉️ contato@joiaselegantes.com</p>
              </div>
            </div>

            {/* Links Úteis */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Links Úteis</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Garantia</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Certificados</a></li>
              </ul>
            </div>

            {/* Atendimento */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Atendimento</h3>
              <div className="space-y-2 text-gray-300">
                <p>Segunda a Sexta: 9h às 18h</p>
                <p>Sábado: 9h às 14h</p>
                <p>Domingo: Fechado</p>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-400">
                  Entre em contato via WhatsApp para atendimento personalizado
                </p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Joias Elegantes. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      {joiaAtual && paginaAtual === 'detalhes' && (
        <BotaoWhatsAppFlutuante joia={joiaAtual} />
      )}
    </div>
  );
}

export default App;

