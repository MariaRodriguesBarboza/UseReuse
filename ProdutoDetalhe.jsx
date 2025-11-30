import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Loader2, ArrowLeft, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";

const PRODUTOS_EXEMPLO = [
  {
    id: 1,
    nome: "Jaqueta Jeans Oversized",
    preco: 129.9,
    categoria: "Roupas",
    tamanho: "M",
    condicao: "Usado em ótimo estado",
    estoque: 4,
    descricao:
      "Jaqueta jeans ampla, confortável e estilosa, perfeita para compor looks casuais modernos.",
    imagem:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    nome: "Bolsa Vintage Couro",
    preco: 159.9,
    categoria: "Acessórios",
    tamanho: "Único",
    condicao: "Usado em bom estado",
    estoque: 2,
    descricao:
      "Bolsa de couro estilo vintage, ideal para o dia a dia com muito estilo e personalidade.",
    imagem:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    nome: "Tênis Retrô Branco",
    preco: 199.9,
    categoria: "Calçados",
    tamanho: "37",
    condicao: "Pouco uso",
    estoque: 3,
    descricao:
      "Tênis branco estilo retrô, confortável e versátil para diversas ocasiões.",
    imagem:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
  },
];

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buscarProduto = () => {
      const encontrado = PRODUTOS_EXEMPLO.find(
        p => String(p.id) === String(id)
      );
      if (encontrado) return encontrado;

      return {
        id,
        nome: "Vestido Floral Sustentável",
        preco: 99.9,
        categoria: "Moda Feminina",
        tamanho: "M",
        condicao: "Usado em ótimo estado",
        estoque: 3,
        descricao:
          "Vestido leve e confortável feito com tecido reciclado. Ideal para dias ensolarados e ocasiões casuais.",
        imagem:
          "https://images.unsplash.com/photo-1529720317453-c8da503f2051?auto=format&fit=crop&w=900&q=80",
      };
    };

    setTimeout(() => {
      setProduto(buscarProduto());
      setLoading(false);
    }, 300);
  }, [id]);

  const adicionarAoCarrinho = () => {
    try {
      if (!produto) return;

      if (produto.estoque === 0) {
        toast.error("Produto indisponível no momento.");
        return;
      }

      if (typeof window === "undefined") return;

      let atual = [];
      try {
        const salvo = localStorage.getItem("carrinho");
        atual = salvo ? JSON.parse(salvo) : [];
        if (!Array.isArray(atual)) atual = [];
      } catch {
        atual = [];
      }

      const existente = atual.find(
        item => String(item.id) === String(produto.id)
      );

      let novoCarrinho;
      if (existente) {
        novoCarrinho = atual.map(item =>
          String(item.id) === String(produto.id)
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

  if (loading || !produto) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900">
        <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-100">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Carregando produto...</span>
        </div>
      </div>
    );
  }

  const indisponivel = produto.estoque === 0;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>

        <div className="grid gap-10 md:grid-cols-2 items-start bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-neutral-200 dark:border-neutral-700 p-6 md:p-8">
          <div className="w-full">
            <div className="w-full h-80 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-700 mb-4">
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
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Imagens meramente ilustrativas.
            </p>
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-rose-600 dark:text-rose-400 mb-3">
              {produto.nome}
            </h1>

            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              {produto.descricao}
            </p>

            <div className="space-y-1 text-sm text-neutral-700 dark:text-neutral-300 mb-4">
              <p>
                <span className="font-semibold">Categoria:</span>{" "}
                {produto.categoria}
              </p>
              <p>
                <span className="font-semibold">Tamanho:</span>{" "}
                {produto.tamanho}
              </p>
              <p>
                <span className="font-semibold">Condição:</span>{" "}
                {produto.condicao}
              </p>
              <p>
                <span className="font-semibold">Estoque:</span>{" "}
                <span className={indisponivel ? "text-red-500" : "text-emerald-600"}>
                  {indisponivel
                    ? "Indisponível"
                    : `${produto.estoque} disponível(is)`}
                </span>
              </p>
            </div>

            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-6">
              R$ {produto.preco.toFixed(2)}
            </p>

            <button
              onClick={adicionarAoCarrinho}
              disabled={indisponivel}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold shadow-md transition ${
                indisponivel
                  ? "bg-neutral-400 text-neutral-100 cursor-not-allowed"
                  : "bg-rose-600 hover:bg-rose-700 text-white"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {indisponivel ? "Indisponível" : "Adicionar ao carrinho"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
