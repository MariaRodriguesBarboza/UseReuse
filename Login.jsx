import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider, facebookProvider, db } from "../config/firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import { Facebook, Loader2 } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginAdminManually } = useAuth();
  const navigate = useNavigate();

  const redirectAfterLogin = (role, message) => {
    toast.success(message, { icon: "✨" });
    setTimeout(() => {
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    }, 800);
  };

  const getUserRole = async (uid) => {
    try {
      const docRef = doc(db, "usuarios", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) return docSnap.data().role || "user";
      return "user";
    } catch (error) {
      console.error("Erro ao buscar role do usuário:", error);
      return "user";
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (email === "admin@admin.com" && password === "admin123") {
      loginAdminManually();
      redirectAfterLogin("admin", "Login administrativo realizado com sucesso!");
      setLoading(false);
      return;
    }

    try {
      await setPersistence(auth, browserLocalPersistence);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const role = await getUserRole(userCredential.user.uid);
      redirectAfterLogin(role, "Login realizado com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Falha no login. Verifique e-mail e senha.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      const result = await signInWithPopup(auth, googleProvider);
      const role = await getUserRole(result.user.uid);
      redirectAfterLogin(role, `Bem-vindo(a), ${result.user.displayName}! 🎉`);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao fazer login com o Google.");
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    setLoading(true);
    try {
      await setPersistence(auth, browserLocalPersistence);
      const result = await signInWithPopup(auth, facebookProvider);
      const role = await getUserRole(result.user.uid);
      redirectAfterLogin(role, `Bem-vindo(a), ${result.user.displayName}! 💙`);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao fazer login com o Facebook.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 transition-colors duration-300 px-4">
      <Toaster position="top-right" />
      <div className="w-full max-w-md bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-8 border border-gray-100 dark:border-neutral-700 transition-all">
        <div className="flex justify-between border-b border-gray-200 dark:border-neutral-700 pb-3 mb-6">
          <span className="text-rose-600 dark:text-rose-400 font-semibold border-b-2 border-rose-500 pb-1">
            Login
          </span>
          <Link
            to="/cadastro"
            className="text-gray-500 hover:text-rose-600 dark:text-gray-300 dark:hover:text-rose-400 transition"
          >
            Cadastre-se
          </Link>
        </div>

        <button
          onClick={handleFacebookLogin}
          disabled={loading}
          className="flex items-center justify-center w-full gap-2 bg-[#1877F2] text-white py-2 rounded-md font-medium mb-3 hover:bg-[#145DB2] transition disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Facebook className="w-4 h-4" />}
          Entrar com o Facebook
        </button>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex items-center justify-center w-full gap-2 border border-gray-300 dark:border-neutral-600 text-gray-700 dark:text-gray-100 py-2 rounded-md font-medium mb-4 hover:bg-gray-50 dark:hover:bg-neutral-700 transition disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="animate-spin w-4 h-4" />
          ) : (
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-4 h-4"
            />
          )}
          Entrar com o Google
        </button>

        <div className="flex items-center mb-4">
          <hr className="flex-1 border-gray-300 dark:border-neutral-600" />
          <span className="px-2 text-gray-400 dark:text-gray-500 text-sm">ou</span>
          <hr className="flex-1 border-gray-300 dark:border-neutral-600" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-xs text-gray-500 hover:text-gray-700"
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-rose-600 text-white py-2 rounded-lg font-medium hover:bg-rose-700 transition disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Entrar"}
          </button>
        </form>

        <button
          onClick={() => navigate("/forgot-password")}
          className="mt-4 w-full text-sm text-center text-gray-500 hover:text-rose-500 transition"
        >
          Esqueceu sua senha?
        </button>
      </div>
    </div>
  );
}
