import { useState } from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import BotaoWhatsApp from './BotaoWhatsApp';
import { formatPrice, formatDescription, getImageUrl } from '../utils/constants';

const JoiaCard = ({ joia, onViewDetails }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(joia);
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-0">
        {/* Imagem da Joia */}
        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-pulse bg-gray-200 w-full h-full"></div>
            </div>
          )}
          
          <img
            src={imageError ? '/placeholder-joia.jpg' : getImageUrl(joia.imagemPrincipal)}
            alt={joia.nome}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
          />

          {/* Overlay com ações */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={handleViewDetails}
                className="bg-white/90 hover:bg-white"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/90 hover:bg-white"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Badge de disponibilidade */}
          {!joia.disponivel && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
              Indisponível
            </div>
          )}

          {/* Badge de categoria */}
          {joia.categoria && (
            <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded text-xs font-medium">
              {joia.categoria}
            </div>
          )}
        </div>

        {/* Informações da Joia */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
            {joia.nome}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {formatDescription(joia.descricao, 80)}
          </p>

          {/* Especificações resumidas */}
          {joia.especificacoes && (
            <div className="flex flex-wrap gap-1 mb-3">
              {joia.especificacoes.material && (
                <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                  {joia.especificacoes.material}
                </span>
              )}
              {joia.especificacoes.cor && (
                <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                  {joia.especificacoes.cor}
                </span>
              )}
            </div>
          )}

          {/* Preço */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-bold text-primary">
              {formatPrice(joia.preco)}
            </span>
            {joia.precoOriginal && joia.precoOriginal > joia.preco && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(joia.precoOriginal)}
              </span>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex flex-col space-y-2">
        {/* Botões de ação */}
        <div className="flex space-x-2 w-full">
          <Button
            variant="outline"
            size="sm"
            onClick={handleViewDetails}
            className="flex-1"
          >
            <Eye className="h-4 w-4 mr-2" />
            Ver Detalhes
          </Button>
          
          <BotaoWhatsApp
            joia={joia}
            variant="default"
            size="sm"
            className="flex-1"
          />
        </div>
      </CardFooter>
    </Card>
  );
};

export default JoiaCard;

