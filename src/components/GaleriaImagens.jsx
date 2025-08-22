import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getImageUrl } from '../utils/constants';

const GaleriaImagens = ({ imagens, nomeJoia }) => {
  const [imagemAtual, setImagemAtual] = useState(0);
  const [modalAberto, setModalAberto] = useState(false);
  const [imageErrors, setImageErrors] = useState({});

  const imagensValidas = imagens?.filter(img => img) || [];

  if (imagensValidas.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">Nenhuma imagem disponível</p>
      </div>
    );
  }

  const proximaImagem = () => {
    setImagemAtual((prev) => (prev + 1) % imagensValidas.length);
  };

  const imagemAnterior = () => {
    setImagemAtual((prev) => (prev - 1 + imagensValidas.length) % imagensValidas.length);
  };

  const selecionarImagem = (index) => {
    setImagemAtual(index);
  };

  const abrirModal = () => {
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
  };

  const handleImageError = (index) => {
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  return (
    <>
      {/* Galeria Principal */}
      <div className="space-y-4">
        {/* Imagem Principal */}
        <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
          <img
            src={imageErrors[imagemAtual] ? '/placeholder-joia.jpg' : getImageUrl(imagensValidas[imagemAtual])}
            alt={`${nomeJoia} - Imagem ${imagemAtual + 1}`}
            className="w-full h-full object-cover"
            onError={() => handleImageError(imagemAtual)}
          />

          {/* Controles de navegação */}
          {imagensValidas.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="sm"
                className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={imagemAnterior}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <Button
                variant="secondary"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={proximaImagem}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Botão de zoom */}
          <Button
            variant="secondary"
            size="sm"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={abrirModal}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>

          {/* Indicador de posição */}
          {imagensValidas.length > 1 && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
              {imagemAtual + 1} / {imagensValidas.length}
            </div>
          )}
        </div>

        {/* Miniaturas */}
        {imagensValidas.length > 1 && (
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {imagensValidas.map((imagem, index) => (
              <button
                key={index}
                onClick={() => selecionarImagem(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${
                  index === imagemAtual
                    ? 'border-primary ring-2 ring-primary ring-opacity-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <img
                  src={imageErrors[index] ? '/placeholder-joia.jpg' : getImageUrl(imagem)}
                  alt={`${nomeJoia} - Miniatura ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(index)}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Zoom */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Botão fechar */}
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-4 right-4 z-10"
              onClick={fecharModal}
            >
              <X className="h-4 w-4" />
            </Button>

            {/* Imagem ampliada */}
            <img
              src={imageErrors[imagemAtual] ? '/placeholder-joia.jpg' : getImageUrl(imagensValidas[imagemAtual])}
              alt={`${nomeJoia} - Imagem ampliada ${imagemAtual + 1}`}
              className="max-w-full max-h-full object-contain"
              onError={() => handleImageError(imagemAtual)}
            />

            {/* Controles de navegação no modal */}
            {imagensValidas.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  onClick={imagemAnterior}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                  onClick={proximaImagem}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>

                {/* Indicador no modal */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-2 rounded">
                  {imagemAtual + 1} / {imagensValidas.length}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default GaleriaImagens;

