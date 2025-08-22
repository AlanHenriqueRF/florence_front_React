import { ArrowLeft, Share2, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import GaleriaImagens from './GaleriaImagens';
import BotaoWhatsApp from './BotaoWhatsApp';
import { formatPrice } from '../utils/constants';

const JoiaDetalhes = ({ joia, onVoltar }) => {
  if (!joia) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Joia não encontrada</p>
      </div>
    );
  }

  const handleCompartilhar = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: joia.nome,
          text: `Confira esta joia: ${joia.nome} - ${formatPrice(joia.preco)}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Erro ao compartilhar:', error);
      }
    } else {
      // Fallback para navegadores que não suportam Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Link copiado para a área de transferência!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb e ações */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={onVoltar}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar ao Catálogo</span>
        </Button>

        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={handleCompartilhar}>
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galeria de Imagens */}
        <div>
          <GaleriaImagens 
            imagens={joia.imagens || [joia.imagemPrincipal]} 
            nomeJoia={joia.nome} 
          />
        </div>

        {/* Informações da Joia */}
        <div className="space-y-6">
          {/* Cabeçalho */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              {joia.categoria && (
                <Badge variant="secondary">{joia.categoria}</Badge>
              )}
              {!joia.disponivel && (
                <Badge variant="destructive">Indisponível</Badge>
              )}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {joia.nome}
            </h1>

            {/* Avaliação (placeholder) */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">(4.8) • 24 avaliações</span>
            </div>

            {/* Preço */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl font-bold text-primary">
                {formatPrice(joia.preco)}
              </span>
              {joia.precoOriginal && joia.precoOriginal > joia.preco && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(joia.precoOriginal)}
                </span>
              )}
            </div>
          </div>

          {/* Descrição */}
          <Card>
            <CardHeader>
              <CardTitle>Descrição</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {joia.descricao}
              </p>
            </CardContent>
          </Card>

          {/* Especificações */}
          {joia.especificacoes && (
            <Card>
              <CardHeader>
                <CardTitle>Especificações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {joia.especificacoes.material && (
                    <div>
                      <span className="font-medium text-gray-900">Material:</span>
                      <span className="ml-2 text-gray-700">{joia.especificacoes.material}</span>
                    </div>
                  )}
                  {joia.especificacoes.peso && (
                    <div>
                      <span className="font-medium text-gray-900">Peso:</span>
                      <span className="ml-2 text-gray-700">{joia.especificacoes.peso}</span>
                    </div>
                  )}
                  {joia.especificacoes.tamanho && (
                    <div>
                      <span className="font-medium text-gray-900">Tamanho:</span>
                      <span className="ml-2 text-gray-700">{joia.especificacoes.tamanho}</span>
                    </div>
                  )}
                  {joia.especificacoes.cor && (
                    <div>
                      <span className="font-medium text-gray-900">Cor:</span>
                      <span className="ml-2 text-gray-700">{joia.especificacoes.cor}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ações */}
          <div className="space-y-4">
            <BotaoWhatsApp
              joia={joia}
              variant="default"
              size="lg"
              className="w-full"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full">
                <Heart className="h-4 w-4 mr-2" />
                Favoritar
              </Button>
              <Button variant="outline" className="w-full" onClick={handleCompartilhar}>
                <Share2 className="h-4 w-4 mr-2" />
                Compartilhar
              </Button>
            </div>
          </div>

          {/* Informações adicionais */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center justify-between">
                  <span>Entrega</span>
                  <span>Consulte via WhatsApp</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Garantia</span>
                  <span>1 ano</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Certificado</span>
                  <span>Incluso</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JoiaDetalhes;

