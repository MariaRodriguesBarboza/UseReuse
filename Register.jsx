import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Loader2 } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErro("");

    if (!nome.trim()) return setErro("Digite seu nome completo.");
    if (!email.trim()) return setErro("Digite seu e-mail.");
    if (senha.length < 6) return setErro("A senha deve ter pelo menos 6 caracteres.");
    if (senha !== confirmar) return setErro("As senhas não coincidem.");

    try {
      setLoading(true);

      const cred = await createUserWithEmailAndPassword(auth, email, senha);

      await updateProfile(cred.user, {
        displayName: nome,
      });

      await setDoc(doc(db, "usuarios", cred.user.uid), {
        uid: cred.user.uid,
        nome,
        email,
        role: "user",
        criadoEm: serverTimestamp(),
      });

      setLoading(false);
      navigate("/home");
    } catch (err) {
      console.error("Erro ao registrar:", err);

      switch (err.code) {
        case "auth/email-already-in-use":
          setErro("Este e-mail já está registrado. Tente fazer login ou use outro e-mail.");
          break;
        case "auth/invalid-email":
          setErro("E-mail inválido. Verifique o formato.");
          break;
        case "auth/weak-password":
          setErro("A senha é fraca. Use pelo menos 6 caracteres.");
          break;
        default:
          setErro("Não foi possível criar a conta. Verifique seus dados.");
          break;
      }

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 px-4">
      <div className="w-full max-w-md bg-white dark:bg-neutral-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-neutral-700">
        <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400 mb-6 text-center">
          Criar Conta
        </h1>

        {erro && <p className="text-red-500 text-sm text-center mb-4">{erro}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Nome completo</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Confirmar senha</label>
            <input
              type="password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-rose-600 text-white py-2 rounded-lg font-medium hover:bg-rose-700 transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Criar conta"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          Já tem conta?{" "}
          <Link to="/login" className="text-rose-600 dark:text-rose-400 hover:underline">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}
