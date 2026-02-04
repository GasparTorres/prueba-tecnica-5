"use client";
import { CartProvider } from '../context/CartContext';
import ProductList from '../components/ProductList';
import CartPanel from '../components/CartPanel';

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50 selection:bg-blue-100">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <header className="mb-20">
            <h1 className="text-7xl font-black text-slate-900 tracking-tighter mb-4">
              TechStore<span className="text-blue-600">.</span>
            </h1>
            <p className="text-slate-500 text-xl font-medium max-w-xl leading-relaxed">
              Explora nuestra colección premium de tecnología y accesorios exclusivos.
            </p>
          </header>

          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1">
              <h2 className="text-xs font-black text-blue-600 uppercase tracking-[0.3em] mb-10 border-b pb-4">
                Catálogo de Productos
              </h2>
              <ProductList />
            </div>
            <div className="w-full lg:w-[420px]">
              <CartPanel />
            </div>
          </div>
        </div>
      </div>
    </CartProvider>
  );
}