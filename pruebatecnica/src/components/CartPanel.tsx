"use client";
import { useCart } from '../context/CartContext';

export default function CartPanel() {
  const { cart, totalPrice } = useCart();

  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-2xl shadow-blue-100/30 border border-white sticky top-10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Resumen</h2>
        <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-200">
          {cart.length}
        </div>
      </div>
      
      {cart.length === 0 ? (
        <div className="py-12 text-center">
          <div className="text-4xl mb-4 text-gray-200">🛒</div>
          <p className="text-gray-400 font-medium italic">Tu carrito está vacío</p>
        </div>
      ) : (
        <div className="space-y-4 mb-10 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 text-sm line-clamp-1">{item.title}</span>
                <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">Cant: {item.quantity}</span>
              </div>
              <span className="font-black text-gray-900 text-lg">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="pt-6 border-t-2 border-dashed border-gray-100">
        <div className="flex justify-between items-end mb-8">
          <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Total a pagar</span>
          <span className="text-4xl font-black text-blue-600 tracking-tighter">${totalPrice.toFixed(2)}</span>
        </div>
        
        <button 
          disabled={cart.length === 0}
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-900 transition-all shadow-xl shadow-blue-200 active:translate-y-1 disabled:bg-gray-200 disabled:shadow-none"
        >
          Confirmar Pedido
        </button>
      </div>
    </div>
  );
}