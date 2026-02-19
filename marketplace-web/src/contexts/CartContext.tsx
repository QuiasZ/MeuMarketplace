import { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

// O mesmo tipo de Produto que já usamos no Dashboard
interface Product {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  sellerName: string;
  categoryName: string;
}

// O item do carrinho é um Produto, mas com uma propriedade extra: a quantidade!
interface CartItem extends Product {
  quantity: number;
}

// Tudo o que nosso contexto vai "espalhar" pelo app
interface CartContextData {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number; // Quantidade total de itens
}

// Criando o contexto
const CartContext = createContext<CartContextData>({} as CartContextData);

// O "Provedor" que vai abraçar o nosso aplicativo
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Adiciona ou incrementa se já existir
  function addToCart(product: Product) {
    setCartItems(prevItems => {
      const itemExists = prevItems.find(item => item.id === product.id);
      
      if (itemExists) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      return [...prevItems, { ...product, quantity: 1 }];
    });
  }

  // Remove o item completamente
  function removeFromCart(productId: number) {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  }

  // Aumenta ou diminui a quantidade (+ e -)
  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  // Esvazia o carrinho (útil após finalizar a compra)
  function clearCart() {
    setCartItems([]);
  }

  // Cálculos matemáticos gerados automaticamente!
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Um Hook customizado pra gente usar assim: const { addToCart } = useCart();
export function useCart() {
  return useContext(CartContext);
}