# Catálogo de Joias - React Application

Uma aplicação React moderna para catálogo de joias com integração WhatsApp Business.

## 🚀 Características

- **Catálogo Responsivo**: Grid de joias com visualização adaptável
- **Busca e Filtros**: Busca por texto e filtros por categoria
- **Detalhes Completos**: Galeria de imagens, especificações e descrições
- **WhatsApp Integration**: Contato direto via WhatsApp Business
- **Performance Otimizada**: Lazy loading e otimizações para 100+ usuários simultâneos
- **Design Moderno**: Interface elegante com Tailwind CSS e shadcn/ui

## 🛠️ Tecnologias

- **React 18** - Framework principal
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Lucide Icons** - Ícones
- **Framer Motion** - Animações

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd catalogo-joias
```

2. Instale as dependências:
```bash
pnpm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api
VITE_API_AUTHORIZATION_TOKEN=your-auth-token-here

# WhatsApp Business Configuration
VITE_WHATSAPP_BUSINESS_NUMBER=5511999999999
VITE_EMPRESA_NOME=Joias Elegantes

# App Configuration
VITE_APP_TITLE=Catálogo de Joias
VITE_ITEMS_PER_PAGE=12
```

4. Inicie o servidor de desenvolvimento:
```bash
pnpm run dev
```

## 🔧 Scripts Disponíveis

- `pnpm run dev` - Inicia o servidor de desenvolvimento
- `pnpm run build` - Gera build de produção
- `pnpm run preview` - Visualiza o build de produção
- `pnpm run lint` - Executa o linter

## 📱 API Backend

A aplicação espera uma API REST com os seguintes endpoints:

### Joias
- `GET /api/joias` - Lista todas as joias
- `GET /api/joias/:id` - Busca joia por ID
- `GET /api/joias/search?q=query` - Busca joias por texto
- `GET /api/categorias` - Lista categorias disponíveis

### Estrutura de Dados - Joia
```typescript
interface Joia {
  id: string;
  nome: string;
  preco: number;
  descricao: string;
  categoria: string;
  imagens: string[];
  imagemPrincipal: string;
  disponivel: boolean;
  especificacoes?: {
    material?: string;
    peso?: string;
    tamanho?: string;
    cor?: string;
  };
}
```

### Autenticação
Todas as requisições devem incluir o header:
```
Authorization: Bearer {VITE_API_AUTHORIZATION_TOKEN}
```

## 📞 WhatsApp Business

Para configurar o WhatsApp Business:

1. Configure o número no arquivo `.env`:
```env
VITE_WHATSAPP_BUSINESS_NUMBER=5511999999999
```

2. O número deve estar no formato internacional (sem + no início)

3. A mensagem será formatada automaticamente com:
   - Nome da joia
   - Preço
   - Descrição
   - Especificações

## 🎨 Customização

### Cores e Tema
As cores podem ser customizadas no arquivo `src/App.css` através das variáveis CSS.

### Categorias
As categorias são definidas em `src/utils/constants.js`:
```javascript
export const CATEGORIAS = [
  'Todas',
  'Anéis',
  'Colares',
  'Brincos',
  'Pulseiras',
  'Relógios',
  'Conjuntos',
];
```

### Mensagens
Todas as mensagens da aplicação estão centralizadas em `src/utils/constants.js`.

## 🚀 Deploy

### Build de Produção
```bash
pnpm run build
```

### Deploy Estático
O projeto pode ser deployado em qualquer serviço de hospedagem estática:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Variáveis de Ambiente em Produção
Certifique-se de configurar todas as variáveis de ambiente no seu serviço de deploy.

## 📊 Performance

A aplicação foi otimizada para suportar 100+ usuários simultâneos:

- **Lazy Loading**: Imagens carregadas sob demanda
- **Code Splitting**: Componentes carregados dinamicamente
- **Caching**: Cache de dados da API
- **Otimização de Bundle**: Build otimizado com Vite

## 🔒 Segurança

- Token de autorização para API
- Validação de dados
- Sanitização de inputs
- Headers de segurança

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🐛 Troubleshooting

### Problemas Comuns

1. **Imagens não carregam**:
   - Verifique se a API está retornando URLs válidas
   - Configure CORS no backend
   - Verifique as variáveis de ambiente

2. **WhatsApp não abre**:
   - Verifique o formato do número (sem + no início)
   - Teste em dispositivo móvel
   - Verifique se o WhatsApp está instalado

3. **API não responde**:
   - Verifique se o backend está rodando
   - Confirme a URL da API no .env
   - Verifique o token de autorização

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👥 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte, entre em contato através do WhatsApp Business configurado na aplicação.

---

Desenvolvido com ❤️ para Joias Elegantes

