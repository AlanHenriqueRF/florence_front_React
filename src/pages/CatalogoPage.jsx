import { useState, useEffect } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import JoiaCard from '../components/JoiaCard';
import Loading, { InlineLoading } from '../components/Loading';
import apiService from '../services/api';
import { CATEGORIAS, MESSAGES, APP_CONFIG } from '../utils/constants';

const CatalogoPage = ({ onViewDetails, searchQuery }) => {
  const [joias, setJoias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const [ordenacao, setOrdenacao] = useState('nome');
  const [visualizacao, setVisualizacao] = useState('grid');
  const [paginaAtual, setPaginaAtual] = useState(1);

  // Carregar joias
  useEffect(() => {
    carregarJoias();
  }, []);

  // Filtrar por busca
  useEffect(() => {
    if (searchQuery) {
      buscarJoias(searchQuery);
    } else {
      carregarJoias();
    }
  }, [searchQuery]);

  const carregarJoias = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simular dados para desenvolvimento (remover quando API estiver pronta)
      const joiasMock = [
        {
          id: '1',
          nome: 'Anel de Ouro 18k com Diamante',
          preco: 2500.00,
          descricao: 'Elegante anel de ouro 18k com diamante central de 0.5 quilates. Peça única e sofisticada.',
          categoria: 'Anéis',
          imagemPrincipal: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
          imagens: [
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Ouro 18k',
            peso: '3.2g',
            tamanho: 'Ajustável',
            cor: 'Dourado'
          }
        },
        {
          id: '2',
          nome: 'Colar de Pérolas Naturais',
          preco: 1800.00,
          descricao: 'Colar clássico com pérolas naturais cultivadas. Fecho em ouro branco 18k.',
          categoria: 'Colares',
          imagemPrincipal: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
          imagens: [
            'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Pérolas naturais',
            peso: '15g',
            tamanho: '45cm',
            cor: 'Branco'
          }
        },
        {
          id: '3',
          nome: 'Brincos de Esmeralda',
          preco: 3200.00,
          descricao: 'Brincos sofisticados com esmeraldas colombianas e diamantes. Montagem em ouro branco.',
          categoria: 'Brincos',
          imagemPrincipal: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
          imagens: [
            'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400'
          ],
          disponivel: true,
          especificacoes: {
            material: 'Ouro branco 18k',
            peso: '4.8g',
            tamanho: '2cm',
            cor: 'Verde'
          }
        },
        {
          id: '4',
          nome: 'Pulseira Tennis de Diamantes',
          preco: 5500.00,
          descricao: 'Pulseira tennis com diamantes lapidação brilhante. Fecho de segurança.',
          categoria: 'Pulseiras',
          imagemPrincipal: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
          imagens: [
            'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400'
          ],
          disponivel: false,
          especificacoes: {
            material: 'Ouro branco 18k',
            peso: '12g',
            tamanho: '18cm',
            cor: 'Branco'
          }
        }
      ];

      setJoias(joiasMock);
      
      // Código real da API (descomentar quando API estiver pronta)
      // const response = await apiService.getJoias();
      // setJoias(response.data || response);
      
    } catch (err) {
      console.error('Erro ao carregar joias:', err);
      setError(MESSAGES.ERROR_NETWORK);
    } finally {
      setLoading(false);
    }
  };

  const buscarJoias = async (query) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simular busca (remover quando API estiver pronta)
      const joiasFiltradas = joias.filter(joia =>
        joia.nome.toLowerCase().includes(query.toLowerCase()) ||
        joia.descricao.toLowerCase().includes(query.toLowerCase()) ||
        joia.categoria.toLowerCase().includes(query.toLowerCase())
      );
      
      setJoias(joiasFiltradas);
      
      // Código real da API (descomentar quando API estiver pronta)
      // const response = await apiService.searchJoias(query);
      // setJoias(response.data || response);
      
    } catch (err) {
      console.error('Erro ao buscar joias:', err);
      setError(MESSAGES.ERROR_NETWORK);
    } finally {
      setLoading(false);
    }
  };

  // Filtrar e ordenar joias
  const joiasFiltradas = joias
    .filter(joia => categoriaFiltro === 'Todas' || joia.categoria === categoriaFiltro)
    .sort((a, b) => {
      switch (ordenacao) {
        case 'preco-asc':
          return a.preco - b.preco;
        case 'preco-desc':
          return b.preco - a.preco;
        case 'nome':
          return a.nome.localeCompare(b.nome);
        default:
          return 0;
      }
    });

  // Paginação
  const itensPorPagina = APP_CONFIG.ITEMS_PER_PAGE;
  const totalPaginas = Math.ceil(joiasFiltradas.length / itensPorPagina);
  const indiceInicio = (paginaAtual - 1) * itensPorPagina;
  const joiasPaginadas = joiasFiltradas.slice(indiceInicio, indiceInicio + itensPorPagina);

  if (loading) {
    return <Loading message="Carregando catálogo..." size="large" />;
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 mb-4">{error}</p>
        <Button onClick={carregarJoias}>Tentar Novamente</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cabeçalho */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Catálogo de Joias
        </h1>
        <p className="text-gray-600">
          Descubra nossa coleção exclusiva de joias finas
        </p>
      </div>

      {/* Filtros e Controles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex flex-wrap gap-4">
          {/* Filtro por Categoria */}
          <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIAS.map(categoria => (
                <SelectItem key={categoria} value={categoria}>
                  {categoria}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Ordenação */}
          <Select value={ordenacao} onValueChange={setOrdenacao}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nome">Nome A-Z</SelectItem>
              <SelectItem value="preco-asc">Menor Preço</SelectItem>
              <SelectItem value="preco-desc">Maior Preço</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Controles de Visualização */}
        <div className="flex items-center space-x-2">
          <Button
            variant={visualizacao === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setVisualizacao('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={visualizacao === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setVisualizacao('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Resultados */}
      <div className="mb-6">
        <p className="text-gray-600">
          {joiasFiltradas.length} {joiasFiltradas.length === 1 ? 'joia encontrada' : 'joias encontradas'}
          {searchQuery && ` para "${searchQuery}"`}
        </p>
      </div>

      {/* Grid de Joias */}
      {joiasPaginadas.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{MESSAGES.NO_RESULTS}</p>
        </div>
      ) : (
        <div className={`grid gap-6 mb-8 ${
          visualizacao === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {joiasPaginadas.map(joia => (
            <JoiaCard
              key={joia.id}
              joia={joia}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}

      {/* Paginação */}
      {totalPaginas > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <Button
            variant="outline"
            disabled={paginaAtual === 1}
            onClick={() => setPaginaAtual(prev => prev - 1)}
          >
            Anterior
          </Button>
          
          <span className="px-4 py-2 text-sm text-gray-600">
            Página {paginaAtual} de {totalPaginas}
          </span>
          
          <Button
            variant="outline"
            disabled={paginaAtual === totalPaginas}
            onClick={() => setPaginaAtual(prev => prev + 1)}
          >
            Próxima
          </Button>
        </div>
      )}
    </div>
  );
};

export default CatalogoPage;

