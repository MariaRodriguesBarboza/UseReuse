// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 py-16 px-6 flex items-center justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 leading-tight">
            Garimpo fashion com<br />propósito
          </h1>

          <p className="text-neutral-600 dark:text-neutral-300 mt-4 text-lg">
            Peças selecionadas, preços justos e impacto positivo.<br />
            Reutilize moda e apoie um consumo mais consciente ♻️
          </p>

          <div className="flex gap-4 mt-8">
            <button
              onClick={() => navigate("/produtos")}
              className="px-6 py-3 bg-rose-600 text-white rounded-lg text-sm font-semibold hover:bg-rose-700 transition"
            >
              Ver produtos
            </button>

            <button
              onClick={() => navigate("/como-funciona")}
              className="px-6 py-3 border border-gray-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-lg text-sm font-semibold hover:bg-gray-100 dark:hover:bg-neutral-700 transition"
            >
              Como funciona
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl w-full h-[320px] md:h-[380px] bg-pink-200 dark:bg-pink-300/20 overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80"
              alt="Moda sustentável"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute top-4 right-4 bg-white dark:bg-neutral-800 px-4 py-2 rounded-full shadow text-sm font-medium text-neutral-700 dark:text-neutral-200 border border-gray-200 dark:border-neutral-700">
            +1.2k peças já reutilizadas ✨
          </div>
        </div>
      </div>
    </div>
  );
}
