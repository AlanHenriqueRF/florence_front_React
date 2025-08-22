import { useState, useEffect } from 'react';
import JoiaDetalhes from '../components/JoiaDetalhes';
import { FullPageLoading } from '../components/Loading';
import apiService from '../services/api';
import { MESSAGES } from '../utils/constants';

const DetalhesPage = ({ joiaId, onVoltar }) => {
  const [joia, setJoia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (joiaId) {
      carregarJoia(joiaId);
    }
  }, [joiaId]);

  const carregarJoia = async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simular dados para desenvolvimento (remover quando API estiver pronta)
      const joiasMock = {
        '1': {
          id: '1',
          nome: 'Anel de Ouro 18k com Diamante',
          preco: 2500.00,
          descricao: 'Elegante anel de ouro 18k com diamante central de 0.5 quilates. Peça única e sofisticada, perfeita para ocasiões especiais. O design clássico combina com qualquer estilo, sendo uma excelente opção para presente ou para compor seu look diário com elegância.',
          categoria: 'Anéis',
          imagemPrincipal: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
          imagens: [
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
            'https://images.unsplash.com/photo-1544376664-80b17f09d399?w=800'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Ouro 18k',
            peso: '3.2g',
            tamanho: 'Ajustável (14-20)',
            cor: 'Dourado'
          }
        },
        '2': {
          id: '2',
          nome: 'Colar de Pérolas Naturais',
          preco: 1800.00,
          descricao: 'Colar clássico com pérolas naturais cultivadas. Fecho em ouro branco 18k. As pérolas foram cuidadosamente selecionadas por sua qualidade e brilho uniforme, criando uma peça atemporal que nunca sai de moda.',
          categoria: 'Colares',
          imagemPrincipal: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
          imagens: [
            'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
            'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Pérolas naturais cultivadas',
            peso: '15g',
            tamanho: '45cm',
            cor: 'Branco nacarado'
          }
        },
        '3': {
          id: '3',
          nome: 'Brincos de Esmeralda',
          preco: 3200.00,
          descricao: 'Brincos sofisticados com esmeraldas colombianas e diamantes. Montagem em ouro branco. As esmeraldas possuem cor intensa e pureza excepcional, complementadas por diamantes que realçam o brilho natural das pedras.',
          categoria: 'Brincos',
          imagemPrincipal: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
          imagens: [
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
            'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Ouro branco 18k, Esmeraldas, Diamantes',
            peso: '4.8g',
            tamanho: '2cm de comprimento',
            cor: 'Verde esmeralda'
          }
        },
        '4': {
          id: '4',
          nome: 'Pulseira Tennis de Diamantes',
          preco: 5500.00,
          descricao: 'Pulseira tennis com diamantes lapidação brilhante. Fecho de segurança duplo para maior proteção. Cada diamante foi cuidadosamente selecionado e lapidado para maximizar o brilho e criar um efeito deslumbrante.',
          categoria: 'Pulseiras',
          imagemPrincipal: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
          imagens: [
            'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
          ],
          disponivel: false,
          especificacoes: {
            material: 'Ouro branco 18k, Diamantes',
            peso: '12g',
            tamanho: '18cm (ajustável)',
            cor: 'Branco brilhante'
          }
        }
      };

      const joiaEncontrada = joiasMock[id];
      
      if (!joiaEncontrada) {
        setError(MESSAGES.ERROR_NOT_FOUND);
        return;
      }
      
      setJoia(joiaEncontrada);
      
      // Código real da API (descomentar quando API estiver pronta)
      // const response = await apiService.getJoiaById(id);
      // setJoia(response.data || response);
      
    } catch (err) {
      console.error('Erro ao carregar joia:', err);
      setError(MESSAGES.ERROR_NETWORK);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <FullPageLoading message="Carregando detalhes da joia..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4 text-lg">{error}</p>
          <button
            onClick={onVoltar}
            className="bg-primary text-white px-6 py-2 rounded hover:bg-primary/90 transition-colors"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <JoiaDetalhes 
      joia={joia} 
      onVoltar={onVoltar}
    />
  );
};

export default DetalhesPage;

