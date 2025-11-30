import React from "react";
import { useNavigate } from "react-router-dom";
import { User, MapPin, Package, ArrowLeft } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  // 🔹 Exemplo de dados estáticos (substituir por dados dinâmicos no futuro)
  const usuario = {
    nome: "Ana Souza",
    cidade: "São Paulo - SP",
    produtos: 42,
    bio: "Apaixonada por moda sustentável e garimpos únicos. Cada peça tem uma história 💚",
    imagem:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10 transition-all">
        {/* 🔹 Botão de voltar */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>

        {/* 🔹 Cabeçalho */}
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src={usuario.imagem}
            alt={usuario.nome}
            className="w-32 h-32 rounded-full object-cover border-4 border-rose-500 mb-4"
          />
          <h1 className="text-3xl font-bold text-rose-600 dark:text-rose-400">
            {usuario.nome}
          </h1>
          <p className="flex items-center gap-1 text-gray-600 dark:text-gray-300 mt-2">
            <MapPin className="w-4 h-4 text-rose-500" /> {usuario.cidade}
          </p>
        </div>

        {/* 🔹 Bio */}
        <p className="text-center text-gray-700 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
          {usuario.bio}
        </p>

        {/* 🔹 Estatísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 text-center">
          <div className="bg-gray-100 dark:bg-neutral-700 rounded-xl p-5 shadow-sm">
            <User className="w-6 h-6 mx-auto text-rose-500 mb-2" />
            <p className="text-gray-500 dark:text-gray-300 text-sm">
              Vendedora Reuse
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Perfil Verificado ✅
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-neutral-700 rounded-xl p-5 shadow-sm">
            <Package className="w-6 h-6 mx-auto text-rose-500 mb-2" />
            <p className="text-gray-500 dark:text-gray-300 text-sm">
              Produtos Ativos
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {usuario.produtos}
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-neutral-700 rounded-xl p-5 shadow-sm">
            <MapPin className="w-6 h-6 mx-auto text-rose-500 mb-2" />
            <p className="text-gray-500 dark:text-gray-300 text-sm">Local</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {usuario.cidade}
            </p>
          </div>
        </div>

        {/* 🔹 Botão de ação */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/produtos")}
            className="px-6 py-3 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition shadow-md"
          >
            Ver Produtos da Vendedora
          </button>
        </div>
      </div>
    </div>
  );
}
