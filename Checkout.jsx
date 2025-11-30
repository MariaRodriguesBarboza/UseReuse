import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  Loader2,
  Truck,
  BadgeCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { db, auth } from "../config/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function Checkout() {
  const navigate = useNavigate();
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = auth.currentUser;

  // Dados de envio
  const [envio, setEnvio] = useState({
    nome: "",
    email: "",
    telefone: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  // Dados de pagamento
  const [pagamento, setPagamento] = useState({
    metodo: "cartao",
    nomeCartao: "",
    numeroCartao: "",
    validade: "",
    cvv: "",
  });

  useEffect(() => {
    try {
      const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");
      if (!Array.isArray(carrinho) || carrinho.length === 0) {
        toast.error("Seu carrinho está vazio.");
        navigate("/carrinho");
        return;
      }
      setItens(carrinho);
    } catch {
      toast.error("Erro ao carregar o carrinho.");
      navigate("/carrinho");
    }
  }, [navigate]);

  const total = itens.reduce(
    (acc, item) => acc + item.preco * (item.quantidade || 1),
    0
  );

  const handleEnvioChange = (field, value) => {
    setEnvio((prev) => ({ ...prev, [field]: value }));
  };

  const handlePagamentoChange = (field, value) => {
    setPagamento((prev) => ({ ...prev, [field]: value }));
  };

  const validarFormulario = () => {
    const obrigatoriosEnvio = [
      "nome",
      "email",
      "telefone",
      "cep",
      "endereco",
      "numero",
      "bairro",
      "cidade",
      "estado",
    ];

    for (const campo of obrigatoriosEnvio) {
      if (!envio[campo]?.trim()) {
        toast.error("Preencha todos os campos de envio.");
        return false;
      }
    }

    if (pagamento.metodo === "cartao") {
      if (
        !pagamento.nomeCartao.trim() ||
        !pagamento.numeroCartao.trim() ||
        !pagamento.validade.trim() ||
        !pagamento.cvv.trim()
      ) {
        toast.error("Preencha todos os dados do cartão.");
        return false;
      }
    }

    return true;
  };

  const finalizarCompra = async (e) => {
    e.preventDefault();
    if (!itens.length) {
      toast.error("Seu carrinho está vazio.");
      return;
    }

    if (!validarFormulario()) return;

    if (!user) {
      toast.error("Você precisa estar logado para finalizar a compra.");
      return;
    }

    setLoading(true);

    try {
      const pedidoFirebase = {
        usuarioId: user.uid,
        itens,
        total,
        envio,
        pagamento: {
          metodo: pagamento.metodo,
          ultimos4:
            pagamento.metodo === "cartao"
              ? pagamento.numeroCartao.slice(-4)
              : null,
        },
        data: serverTimestamp(),
      };

      // Salvar pedido no Firebase
      await addDoc(collection(db, "pedidos"), pedidoFirebase);

      // Limpa carrinho
      localStorage.removeItem("carrinho");
      window.dispatchEvent(new Event("carrinhoAtualizado"));

      toast.success("Compra finalizada com sucesso!");
      navigate("/confirmacao");
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível finalizar a compra.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 py-10 px-6">
      <div className="max-w-6xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-8 md:p-10">
        <button
          onClick={() => navigate("/carrinho")}
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-rose-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao carrinho
        </button>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <BadgeCheck className="w-7 h-7" />
              Finalizar compra
            </h1>
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
              Preencha os dados para concluir seu pedido.
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total do pedido
            </p>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">
              R$ {total.toFixed(2)}
            </p>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={finalizarCompra} className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          {/* ENVIO */}
          <div className="space-y-8">
            <section className="p-6 border rounded-xl dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
              <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Truck className="w-5 h-5 text-rose-500" />
                Dados de envio
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                {/* Campos de envio aqui */}
                {Object.keys(envio).map((field) => (
                  <div
                    key={field}
                    className={
                      field === "endereco" || field === "complemento"
                        ? "md:col-span-2"
                        : ""
                    }
                  >
                    <label className="text-sm text-gray-600 dark:text-gray-300 capitalize">
                      {field}
                    </label>
                    <input
                      type="text"
                      value={envio[field]}
                      onChange={(e) =>
                        handleEnvioChange(field, e.target.value)
                      }
                      className="w-full px-4 py-2 rounded-lg border dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* PAGAMENTO */}
            <section className="p-6 border rounded-xl dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
              <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
                <CreditCard className="w-5 h-5 text-rose-500" />
                Dados de pagamento
              </h2>

              <div className="flex gap-4 mb-4">
                {["cartao", "pix", "boleto"].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() =>
                      setPagamento((p) => ({ ...p, metodo: method }))
                    }
                    className={`px-3 py-2 rounded-full border ${
                      pagamento.metodo === method
                        ? "bg-rose-600 text-white"
                        : "dark:border-neutral-600"
                    }`}
                  >
                    {method.toUpperCase()}
                  </button>
                ))}
              </div>

              {pagamento.metodo === "cartao" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    placeholder="Nome no cartão"
                    value={pagamento.nomeCartao}
                    onChange={(e) =>
                      handlePagamentoChange("nomeCartao", e.target.value)
                    }
                    className="md:col-span-2 px-4 py-2 rounded-lg border dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900"
                  />
                  <input
                    placeholder="Número do cartão"
                    value={pagamento.numeroCartao}
                    onChange={(e) =>
                      handlePagamentoChange("numeroCartao", e.target.value)
                    }
                    className="md:col-span-2 px-4 py-2 rounded-lg border dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900"
                  />
                  <input
                    placeholder="Validade"
                    value={pagamento.validade}
                    onChange={(e) =>
                      handlePagamentoChange("validade", e.target.value)
                    }
                    className="px-4 py-2 rounded-lg border dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900"
                  />
                  <input
                    placeholder="CVV"
                    value={pagamento.cvv}
                    onChange={(e) =>
                      handlePagamentoChange("cvv", e.target.value)
                    }
                    className="px-4 py-2 rounded-lg border dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900"
                  />
                </div>
              )}
            </section>
          </div>

          {/* RESUMO */}
          <aside>
            <section className="p-6 border rounded-xl dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900">
              <h2 className="text-lg font-semibold mb-4">Resumo do pedido</h2>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {itens.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.imagem}
                        alt={item.nome}
                        className="w-14 h-14 rounded object-cover"
                      />
                      <div>
                        <p className="font-medium">{item.nome}</p>
                        <p className="text-sm text-gray-500">
                          Quantidade: {item.quantidade || 1}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-rose-600">
                      R$ {(item.preco * (item.quantidade || 1)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t dark:border-neutral-700 flex justify-between">
                <span>Total</span>
                <span className="text-xl font-bold text-rose-600">
                  R$ {total.toFixed(2)}
                </span>
              </div>
            </section>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-4 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Processando...
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" /> Finalizar compra
                </>
              )}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
