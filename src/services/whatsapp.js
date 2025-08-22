// Serviço para integração com WhatsApp Business
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER;
const EMPRESA_NOME = import.meta.env.VITE_EMPRESA_NOME;

class WhatsAppService {
  constructor() {
    this.phoneNumber = WHATSAPP_NUMBER;
    this.empresaNome = EMPRESA_NOME;
  }

  // Formatar mensagem para WhatsApp
  formatMessage(joia) {
    const message = `Olá! Tenho interesse na seguinte joia:

🔸 *${joia.nome}*
💰 *Preço:* R$ ${joia.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
📝 *Descrição:* ${joia.descricao}

${joia.especificacoes ? this.formatEspecificacoes(joia.especificacoes) : ''}

Gostaria de mais informações sobre disponibilidade e formas de pagamento.

Obrigado(a)!`;

    return message;
  }

  // Formatar especificações da joia
  formatEspecificacoes(specs) {
    let especificacoes = '*Especificações:*\n';
    
    if (specs.material) {
      especificacoes += `• Material: ${specs.material}\n`;
    }
    if (specs.peso) {
      especificacoes += `• Peso: ${specs.peso}\n`;
    }
    if (specs.tamanho) {
      especificacoes += `• Tamanho: ${specs.tamanho}\n`;
    }
    if (specs.cor) {
      especificacoes += `• Cor: ${specs.cor}\n`;
    }
    
    return especificacoes + '\n';
  }

  // Gerar link do WhatsApp
  generateWhatsAppLink(joia) {
    const message = this.formatMessage(joia);
    const encodedMessage = encodeURIComponent(message);
    
    // Formato internacional do número (sem + no início)
    const formattedNumber = this.phoneNumber.replace(/\D/g, '');
    
    return `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
  }

  // Abrir WhatsApp em nova aba
  openWhatsApp(joia) {
    const link = this.generateWhatsAppLink(joia);
    window.open(link, '_blank');
  }

  // Verificar se o número está configurado
  isConfigured() {
    return this.phoneNumber && this.phoneNumber.length > 0;
  }
}

// Instância singleton do serviço
const whatsappService = new WhatsAppService();

export default whatsappService;

