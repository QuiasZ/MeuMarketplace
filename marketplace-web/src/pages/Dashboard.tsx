import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Package, ShoppingCart, Plus } from 'lucide-react'; 
import { api } from '../services/api';
import { NewProductModal } from '../components/NewProductModal';
import { useCart } from '../contexts/CartContext';
import { CartSidebar } from '../components/CartSidebar';

interface Product {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  sellerName: string;
  categoryName: string;
}

export function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  
  // Extraindo o que precisamos do Contexto do Carrinho
  const { addToCart, cartCount } = useCart();
  
  const user = JSON.parse(localStorage.getItem('@Marketplace:user') || '{}');

  async function fetchProducts() {
    try {
      const response = await api.get('/Products');
      setProducts(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos", error);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleLogout() {
    localStorage.removeItem('@Marketplace:token');
    localStorage.removeItem('@Marketplace:user');
    navigate('/'); 
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white relative">
      <header className="bg-zinc-900 border-b border-zinc-800 p-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xl">
            <Package className="w-6 h-6" />
            <span>CyberMarket</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-zinc-400 hover:text-cyan-400 transition-colors">
              <ShoppingCart className="w-7 h-7" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-zinc-900">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="h-6 w-px bg-zinc-800"></div> {/* Linha separadora */}

            <span className="text-zinc-400 hidden sm:block">Olá, <strong className="text-white">{user.name}</strong></span>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg transition-colors text-sm text-red-400"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 mt-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Produtos Disponíveis</h1>
          {user.role === 1 && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg shadow-cyan-500/20"
            >
              + Novo Produto
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-colors group flex flex-col">
              <img 
                src={product.imageUrl} 
                alt={product.title} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                  <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-full">
                    {product.categoryName}
                  </span>
                  <h3 className="mt-3 font-semibold text-lg leading-tight line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2">Vendido por: {product.sellerName}</p>
                </div>
                
                <div className="mt-4 flex flex-col gap-3">
                  <span className="text-2xl font-bold text-white">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                  </span>
                  
                  {/* Botão de Adicionar ao Carrinho */}
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-cyan-600 text-white py-2.5 rounded-lg transition-all font-medium active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <NewProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => fetchProducts()} 
      />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </div>
  );
}