import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Loader2, ShoppingBag, ArrowLeft } from "lucide-react";

export default function Produto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Simulação de busca de produto (substituir por chamada real)
  useEffect(() => {
    setTimeout(() => {
      const exemplo = {
        id,
        nome: "Jaqueta Jeans Oversized",
        descricao:
          "Jaqueta jeans vintage em ótimo estado, modelo oversized unissex. Ideal para compor looks despojados e sustentáveis.",
        preco: 129.9,
        imagem:
          "https://images.unsplash.com/photo-1602810318383-e386cc2a3c2e?auto=format&fit=crop&q=80&w=800",
        categoria: "Roupas",
      };
      setProduto(exemplo);
      setLoading(false);
    }, 800);
  }, [id]);

  // 🔹 Adiciona ao carrinho
  const adicionarAoCarrinho = () => {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const existente = carrinho.find((item) => item.id === produto.id);

    if (existente) {
      existente.quantidade += 1;
    } else {
      carrinho.push({ ...produto, quantidade: 1 });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Produto adicionado ao carrinho 🛒");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-neutral-50 dark:bg-neutral-900 transition">
        <Loader2 className="w-8 h-8 animate-spin text-rose-600 dark:text-rose-400" />
      </div>
    );
  }

  if (!produto) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center bg-neutral-50 dark:bg-neutral-900 transition">
        <p className="text-gray-700 dark:text-gray-200 text-lg">
          Produto não encontrado 😢
        </p>
        <button
          onClick={() => navigate("/produtos")}
          className="mt-4 px-5 py-2 bg-rose-600 text-white rounded-md hover:bg-rose-700 transition shadow-md"
        >
          Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-6 md:p-10">
        {/* 🔹 Botão de Voltar */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>

        {/* 🔹 Layout principal */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Imagem */}
          <div className="flex justify-center">
            <img
              src={produto.imagem}
              alt={produto.nome}
              className="rounded-2xl shadow-md border border-gray-200 dark:border-neutral-700 object-cover w-full max-w-md"
            />
          </div>

          {/* Detalhes */}
          <div>
            <h1 className="text-3xl font-bold text-rose-600 dark:text-rose-400 mb-3">
              {produto.nome}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {produto.descricao}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Categoria:{" "}
              <span className="font-medium text-gray-800 dark:text-gray-200">
                {produto.categoria}
              </span>
            </p>

            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-6">
              R$ {produto.preco.toFixed(2)}
            </p>

            <button
              onClick={adicionarAoCarrinho}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-all font-medium shadow-md"
            >
              <ShoppingBag className="w-5 h-5" />
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
