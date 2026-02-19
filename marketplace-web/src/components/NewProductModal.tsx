import { useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../services/api';

interface NewProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function NewProductModal({ isOpen, onClose, onSuccess }: NewProductModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Se o modal não estiver aberto, não renderiza nada
  if (!isOpen) return null;

  async function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.post('/Products', {
        title,
        description,
        price: Number(price),
        stockQuantity: Number(stockQuantity),
        imageUrl
      });

      // Limpa os campos após o sucesso
      setTitle('');
      setDescription('');
      setPrice('');
      setStockQuantity('');
      setImageUrl('');

      onSuccess(); // Avisa o Dashboard para recarregar a lista
      onClose();   // Fecha o modal
    } catch (error) {
      console.error(error);
      alert('Erro ao cadastrar produto. Verifique os dados.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-lg shadow-2xl overflow-hidden">
        
        {/* Cabeçalho do Modal */}
        <div className="flex justify-between items-center p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold text-white">Cadastrar Novo Produto</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleCreateProduct} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Título</label>
            <input 
              required
              type="text" 
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500"
              placeholder="Ex: Mouse Gamer Sem Fio"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Descrição</label>
            <textarea 
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500 resize-none h-24"
              placeholder="Detalhes do produto..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Preço (R$)</label>
              <input 
                required
                type="number" 
                step="0.01"
                min="0.01"
                value={price}
                onChange={e => setPrice(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-1">Estoque</label>
              <input 
                required
                type="number" 
                min="1"
                value={stockQuantity}
                onChange={e => setStockQuantity(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500"
                placeholder="Ex: 10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">URL da Imagem</label>
            <input 
              required
              type="url" 
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-cyan-500"
              placeholder="https://link-da-imagem.jpg"
            />
          </div>

          {/* Botões de Ação */}
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-zinc-800">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-zinc-400 hover:text-white font-medium transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              {isLoading ? 'Salvando...' : 'Salvar Produto'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}