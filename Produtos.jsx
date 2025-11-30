import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

const PRODUTOS_EXEMPLO = [
  {
    id: 1,
    nome: "Jaqueta Jeans Oversized",
    categoria: "Roupas",
    preco: 129.9,
    imagem:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    nome: "Bolsa Vintage Couro",
    categoria: "Acessórios",
    preco: 159.9,
    imagem:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    nome: "Tênis Retrô Branco",
    categoria: "Calçados",
    preco: 199.9,
    imagem:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setProdutos(PRODUTOS_EXEMPLO);
      setLoading(false);
    }, 400);
  }, []);

  const adicionarAoCarrinho = produto => {
    try {
      if (typeof window === "undefined") return;

      let atual = [];
      try {
        const salvo = localStorage.getItem("carrinho");
        atual = salvo ? JSON.parse(salvo) : [];
        if (!Array.isArray(atual)) atual = [];
      } catch {
        atual = [];
      }

      const existente = atual.find(item => item.id === produto.id);

      let novoCarrinho;
      if (existente) {
        novoCarrinho = atual.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: (item.quantidade || 1) + 1 }
            : item
        );
      } else {
        novoCarrinho = [
          ...atual,
          {
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: 1,
          },
        ];
      }

      localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
      window.dispatchEvent(new Event("carrinhoAtualizado"));
      toast.success("Produto adicionado ao carrinho.");
    } catch (erro) {
      console.error("Erro ao adicionar ao carrinho:", erro);
      toast.error("Não foi possível adicionar ao carrinho.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900">
        <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-100">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Carregando produtos...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-rose-600 dark:text-rose-400 flex items-center justify-center gap-2">
            <span role="img" aria-label="bolsas">
              🛍️
            </span>
            Produtos Disponíveis
          </h1>
          <p className="mt-2 text-neutral-600 dark:text-neutral-300">
            Escolha suas peças favoritas e monte seu look com propósito.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {produtos.map(produto => (
            <div
              key={produto.id}
              className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-neutral-200 dark:border-neutral-700 p-5 flex flex-col"
            >
              <div className="w-full h-56 rounded-xl overflow-hidden mb-4 bg-neutral-100 dark:bg-neutral-700">
                {produto.imagem ? (
                  <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-neutral-400">
                    Sem imagem
                  </div>
                )}
              </div>

              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                {produto.nome}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-2">
                {produto.categoria}
              </p>
              <p className="text-xl font-bold text-rose-600 dark:text-rose-400 mb-4">
                R$ {produto.preco.toFixed(2)}
              </p>

              <div className="mt-auto flex flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => navigate(`/produto/${produto.id}`)}
                  className="flex-1 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition font-medium"
                >
                  Ver detalhes
                </button>

                <button
                  onClick={() => adicionarAoCarrinho(produto)}
                  className="flex-1 py-2 flex items-center justify-center gap-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition font-medium shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
