import { MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import whatsappService from '../services/whatsapp';
import { MESSAGES } from '../utils/constants';

const BotaoWhatsApp = ({ joia, variant = 'default', size = 'default', className = '' }) => {
  const handleWhatsAppClick = () => {
    try {
      if (!whatsappService.isConfigured()) {
        alert('WhatsApp não configurado. Entre em contato conosco por outros meios.');
        return;
      }

      whatsappService.openWhatsApp(joia);
    } catch (error) {
      console.error('Erro ao abrir WhatsApp:', error);
      alert(MESSAGES.WHATSAPP_ERROR);
    }
  };

  const getButtonText = () => {
    switch (size) {
      case 'sm':
        return 'WhatsApp';
      case 'lg':
        return 'Entrar em Contato via WhatsApp';
      default:
        return 'Contato via WhatsApp';
    }
  };

  const getIcon = () => {
    return size === 'sm' ? <Phone className="h-4 w-4" /> : <MessageCircle className="h-5 w-5" />;
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      variant={variant}
      size={size}
      className={`bg-green-600 hover:bg-green-700 text-white ${className}`}
    >
      {getIcon()}
      <span className="ml-2">{getButtonText()}</span>
    </Button>
  );
};

// Componente de botão flutuante para WhatsApp
export const BotaoWhatsAppFlutuante = ({ joia }) => {
  const handleClick = () => {
    try {
      if (!whatsappService.isConfigured()) {
        alert('WhatsApp não configurado. Entre em contato conosco por outros meios.');
        return;
      }

      whatsappService.openWhatsApp(joia);
    } catch (error) {
      console.error('Erro ao abrir WhatsApp:', error);
      alert(MESSAGES.WHATSAPP_ERROR);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
      title="Contato via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
};

export default BotaoWhatsApp;

