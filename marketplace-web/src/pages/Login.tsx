import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/Auth/login', {
        email,
        password
      });

      const { token, user } = response.data;
      
      // Salva o token e os dados do usuário no navegador
      localStorage.setItem('@Marketplace:token', token);
      localStorage.setItem('@Marketplace:user', JSON.stringify(user));

      navigate('/dashboard');
      // Redirecionar para o Dashboard depois...
      
    } catch (err) {
      setError('Email ou senha inválidos. Tente novamente.');
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-2xl">
        
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-cyan-500/10 rounded-full mb-4">
            <LogIn className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Acessar Sistema</h2>
          <p className="text-zinc-400 mt-2">Entre com suas credenciais para continuar</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-2.5 rounded-lg transition-colors mt-6"
          >
            Entrar
          </button>
        </form>

      </div>
    </div>
  );
}