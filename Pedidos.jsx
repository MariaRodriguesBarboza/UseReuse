import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Receipt, Package, Calendar, Trash2 } from "lucide-react";
import { db, auth } from "../config/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "pedidos"),
      where("userId", "==", user.uid),
      orderBy("data", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPedidos(lista);
    });

    return () => unsubscribe();
  }, []);

  // Excluir pedido no Firebase
  const excluirPedido = async (id) => {
    await deleteDoc(doc(db, "pedidos", id));
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white dark:bg-neutral-800 rounded-2xl shadow-md border border-gray-100 dark:border-neutral-700 p-8 md:p-10">

        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </button>

          <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            📦 Meus Pedidos
          </h1>
        </div>

        {pedidos.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Você ainda não possui pedidos realizados 😢
          </p>
        ) : (
          <div className="space-y-6">
            {pedidos.map((pedido) => (
              <div
                key={pedido.id}
                className="bg-gray-50 dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Receipt className="w-5 h-5 text-rose-500" />
                    <h2 className="font-semibold text-gray-900 dark:text-gray-100">
                      Pedido #{pedido.numero}
                    </h2>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    <Calendar className="inline w-4 h-4 mr-1 text-gray-500" />
                    {pedido.dataFormatada}
                  </p>

                  <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-200">
                    {pedido.itens?.map((item) => (
                      <li key={item.id} className="flex justify-between">
                        <span>
                          {item.quantidade}x {item.nome}
                        </span>
                        <span>
                          R$ {(item.preco * item.quantidade).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-2 font-semibold text-rose-600 dark:text-rose-400">
                    Total: R$ {pedido.total.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-3 sm:flex-col sm:gap-2">
                  <button
                    onClick={() =>
                      navigate(`/confirmacao?pedido=${pedido.id}`)
                    }
                    className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition shadow-sm"
                  >
                    <Package className="w-4 h-4" />
                    Detalhes
                  </button>

                  <button
                    onClick={() => excluirPedido(pedido.id)}
                    className="flex items-center gap-1 px-3 py-2 text-sm bg-gray-200 dark:bg-neutral-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-neutral-600 transition"
                  >
                    <Trash2 className="w-4 h-4" /> Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
