import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { api } from '../services/api'; // <-- Adicione esta linha
import { useState } from 'react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [isFinishing, setIsFinishing] = useState(false);

  async function handleCheckout() {
    setIsFinishing(true);
    try {
      // Monta os itens do jeito que o C# espera (CreateOrderDto)
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity
        }))
      };

      // Manda pro backend
      await api.post('/Orders', orderData);
      
      alert('Compra finalizada com sucesso! Seu pedido foi registrado no banco de dados.');
      clearCart();
      onClose();
    } catch (error) {
      console.error(error);
      alert('Erro ao finalizar a compra. Tente novamente.');
    } finally {
      setIsFinishing(false);
    }
  }

  // Se a sidebar não estiver aberta, empurramos ela para fora da tela com Tailwind (translate-x-full)
  return (
    <>
      {/* Fundo escurecido (Overlay) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 transition-opacity"
          onClick={onClose} // Clicar fora fecha o carrinho
        />
      )}

      {/* Gaveta Lateral */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-zinc-900 border-l border-zinc-800 z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Cabeçalho do Carrinho */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-white">
            <ShoppingBag className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold">Seu Carrinho</h2>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Lista de Itens (com rolagem se tiver muitos) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-zinc-500 mt-10">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p>Seu carrinho está vazio.</p>
              <p className="text-sm mt-1">Explore os produtos e adicione aqui!</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex gap-4 bg-zinc-800/50 p-3 rounded-xl border border-zinc-700/50">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white line-clamp-2">{item.title}</h4>
                    <span className="text-xs text-zinc-400">{item.sellerName}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-cyan-400 font-bold">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                    </span>
                    
                    {/* Controles de Quantidade */}
                    <div className="flex items-center gap-3 bg-zinc-900 rounded-lg px-2 py-1 border border-zinc-700">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-zinc-400 hover:text-cyan-400 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-zinc-400 hover:text-cyan-400 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-zinc-500 hover:text-red-500 transition-colors self-start p-1"
                  title="Remover item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Rodapé: Resumo e Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-zinc-800 bg-zinc-900">
            <div className="flex justify-between items-center mb-4 text-lg">
              <span className="text-zinc-400">Total</span>
              <span className="text-2xl font-bold text-white">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cartTotal)}
              </span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isFinishing}
              className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95 flex justify-center items-center gap-2"
            >
              {isFinishing ? 'Processando...' : 'Finalizar Compra'}
            </button>
          </div>
        )}
        
      </div>
    </>
  );
}