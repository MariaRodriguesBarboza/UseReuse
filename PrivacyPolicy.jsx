import React from "react";
import { useNavigate } from "react-router-dom";

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-800 shadow-md rounded-2xl p-8 md:p-10 border border-gray-100 dark:border-neutral-700 transition-all">
        {/* 🔹 Cabeçalho */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-rose-600 dark:text-rose-400 mb-6">
          🔐 Política de Privacidade
        </h1>

        {/* 🔹 Introdução */}
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-justify">
          O <strong>Reuse Brechó Digital</strong> valoriza sua privacidade e está
          comprometido em proteger seus dados pessoais. Este documento explica
          como coletamos, usamos e protegemos as informações dos usuários,
          conforme a <strong>Lei nº 13.709/2018</strong> (Lei Geral de Proteção
          de Dados - LGPD).
        </p>

        {/* 🔹 Seções principais */}
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              1. Coleta de Informações
            </h2>
            <p>
              Coletamos informações pessoais fornecidas voluntariamente, como
              nome, e-mail, telefone e dados de login. Também podemos coletar
              informações automaticamente, como endereço IP, tipo de navegador e
              dados de uso, para melhorar a experiência do usuário.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              2. Uso das Informações
            </h2>
            <p>
              As informações são utilizadas para personalizar sua experiência,
              processar pedidos, enviar notificações, aprimorar nossos serviços
              e garantir a segurança da plataforma. Não compartilhamos seus
              dados com terceiros sem seu consentimento, exceto em casos
              exigidos por lei.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              3. Armazenamento e Segurança
            </h2>
            <p>
              Seus dados são armazenados em servidores seguros e criptografados.
              Adotamos medidas técnicas e administrativas para prevenir acessos
              não autorizados, perdas, destruições ou alterações indevidas das
              informações.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              4. Direitos do Usuário
            </h2>
            <p>
              Você pode solicitar a qualquer momento o acesso, correção ou
              exclusão dos seus dados pessoais. Para isso, entre em contato com
              nossa equipe através do e-mail{" "}
              <a
                href="mailto:suporte@reusebrecho.com"
                className="text-rose-600 dark:text-rose-400 underline hover:text-rose-700 dark:hover:text-rose-300 transition"
              >
                suporte@reusebrecho.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              5. Cookies e Tecnologias de Rastreamento
            </h2>
            <p>
              Utilizamos cookies para melhorar a navegação, lembrar preferências
              e compreender o comportamento dos usuários. Você pode desativar os
              cookies nas configurações do navegador, mas isso pode afetar
              algumas funcionalidades do site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              6. Alterações nesta Política
            </h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir
              mudanças nas práticas da empresa ou em conformidade com novas
              legislações. Recomendamos revisar esta página regularmente.
            </p>
          </section>
        </div>

        {/* 🔹 Rodapé */}
        <div className="mt-10 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>
            Última atualização: <strong>Outubro de 2025</strong>
          </p>
          <p className="mt-2">
            Para mais detalhes sobre exclusão de dados, acesse{" "}
            <span
              onClick={() => navigate("/delete-data")}
              className="text-rose-600 dark:text-rose-400 underline hover:text-rose-700 dark:hover:text-rose-300 cursor-pointer"
            >
              Exclusão de Dados
            </span>
            .
          </p>
        </div>

        {/* 🔹 Botão de retorno */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-all font-medium shadow-md"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
