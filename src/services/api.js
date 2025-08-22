// Serviço de API para comunicação com o backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const AUTH_TOKEN = import.meta.env.VITE_API_AUTHORIZATION_TOKEN;

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.authToken = AUTH_TOKEN;
  }

  // Método genérico para fazer requisições
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.authToken}`,
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Buscar todas as joias
  async getJoias() {
    return this.request('/joias');
  }

  // Buscar joia por ID
  async getJoiaById(id) {
    return this.request(`/joias/${id}`);
  }

  // Buscar joias por categoria
  async getJoiasByCategoria(categoria) {
    return this.request(`/joias?categoria=${categoria}`);
  }

  // Buscar joias com filtros
  async searchJoias(query) {
    return this.request(`/joias/search?q=${encodeURIComponent(query)}`);
  }

  // Buscar categorias disponíveis
  async getCategorias() {
    return this.request('/categorias');
  }
}

// Instância singleton do serviço
const apiService = new ApiService();

export default apiService;

