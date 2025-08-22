// Constantes da aplicação
export const APP_CONFIG = {
  TITLE: import.meta.env.VITE_APP_TITLE || 'Catálogo de Joias',
  ITEMS_PER_PAGE: parseInt(import.meta.env.VITE_ITEMS_PER_PAGE) || 12,
  EMPRESA_NOME: import.meta.env.VITE_EMPRESA_NOME || 'Joias Elegantes',
};

// Categorias de joias (pode ser substituído por dados da API)
export const CATEGORIAS = [
  'Todas',
  'Anéis',
  'Colares',
  'Brincos',
  'Pulseiras',
  'Relógios',
  'Conjuntos',
];

// Configurações de imagem
export const IMAGE_CONFIG = {
  PLACEHOLDER: '/src/assets/placeholder-joia.jpg',
  LAZY_LOADING: true,
  QUALITY: 'high',
};

// Mensagens da aplicação
export const MESSAGES = {
  LOADING: 'Carregando...',
  ERROR_GENERIC: 'Ocorreu um erro. Tente novamente.',
  ERROR_NETWORK: 'Erro de conexão. Verifique sua internet.',
  ERROR_NOT_FOUND: 'Joia não encontrada.',
  NO_RESULTS: 'Nenhuma joia encontrada.',
  WHATSAPP_ERROR: 'Erro ao abrir WhatsApp. Verifique a configuração.',
};

// Configurações de formatação
export const FORMAT_CONFIG = {
  CURRENCY: {
    locale: 'pt-BR',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
};

// Utilitários de formatação
export const formatPrice = (price) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);
};

export const formatDescription = (description, maxLength = 100) => {
  if (description.length <= maxLength) return description;
  return description.substring(0, maxLength) + '...';
};

// Validações
export const isValidJoia = (joia) => {
  return joia && 
         joia.id && 
         joia.nome && 
         typeof joia.preco === 'number' && 
         joia.preco > 0;
};

// Utilitários de URL
export const generateJoiaUrl = (joiaId) => {
  return `/joia/${joiaId}`;
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return IMAGE_CONFIG.PLACEHOLDER;
  if (imagePath.startsWith('http')) return imagePath;
  return `${import.meta.env.VITE_API_BASE_URL}/images/${imagePath}`;
};

