"use client";
import { useEffect, useState } from 'react';
import { Product } from '../types/product';
import { useCart } from '../context/CartContext';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    // Consumimos la API de DummyJSON como se pide en las instrucciones
    fetch('https://dummyjson.com/products?limit=10')
      .then(res => {
        if (!res.ok) throw new Error('Error al obtener productos');
        return res.json();
      })
      .then(data => setProducts(data.products))
      .catch(err => console.error("Error en la petición:", err));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {products.map((product) => (
        <div 
          key={product.id} 
          className="group bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 flex flex-col items-center"
        >
          {/* Contenedor de Imagen con Efecto de escala */}
          <div className="w-full h-56 mb-6 overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center relative">
            <img 
              src={product.thumbnail} 
              alt={product.title} 
              className="max-h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
            />
          </div>

          {/* Información: Nombre y Precio */}
          <div className="w-full text-left">
            <h3 className="text-xl font-extrabold text-gray-800 mb-2 truncate">
              {product.title}
            </h3>
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-black text-blue-600">
                ${product.price}
              </span>
            </div>
            
            {/* Botón "Agregar al carrito" con icono ajustado */}
            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 flex-shrink-0" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6" 
                />
              </svg>
              <span>Añadir a la cesta</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}