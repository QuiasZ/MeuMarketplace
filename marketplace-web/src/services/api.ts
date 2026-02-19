import axios from 'axios';

// Verifique se a porta 5107 é a mesma que seu backend está rodando agora!
export const api = axios.create({
  baseURL: 'http://localhost:5107/api', 
});

// Interceptor: Antes de qualquer requisição sair do React, ele pega o token do LocalStorage e anexa.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('@Marketplace:token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});