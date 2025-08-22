import { Loader2 } from 'lucide-react';

const Loading = ({ message = 'Carregando...', size = 'default' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    default: 'h-8 w-8',
    large: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-primary mb-2`} />
      <p className="text-gray-600 text-sm">{message}</p>
    </div>
  );
};

// Componente para loading de página inteira
export const FullPageLoading = ({ message = 'Carregando...' }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loading message={message} size="large" />
    </div>
  );
};

// Componente para loading inline
export const InlineLoading = ({ message = 'Carregando...' }) => {
  return (
    <div className="flex items-center justify-center py-4">
      <Loading message={message} size="small" />
    </div>
  );
};

export default Loading;

