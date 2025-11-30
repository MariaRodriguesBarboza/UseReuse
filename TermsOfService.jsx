import React from "react";
import { useNavigate } from "react-router-dom";

export default function TermsOfService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-800 shadow-md rounded-2xl p-8 md:p-10 border border-gray-100 dark:border-neutral-700 transition-all">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-rose-600 dark:text-rose-400 mb-6">
          Termos de Serviço
        </h1>

        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-justify">
          Estes Termos de Serviço regulam o uso da plataforma Reuse Brechó Digital. Ao
          criar uma conta ou utilizar o site, você declara que leu, entendeu e concorda
          com estas condições.
        </p>

        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              1. Conta do usuário
            </h2>
            <p>
              Para utilizar os recursos de compra e venda, é necessário criar uma conta
              com dados verdadeiros e atualizados. O usuário é responsável por manter a
              confidencialidade de sua senha e por todas as atividades realizadas em sua
              conta.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              2. Uso da plataforma
            </h2>
            <p>
              A plataforma destina-se à comercialização de produtos usados ou novos em
              bom estado. Não é permitido publicar itens ilegais, ofensivos ou que
              violem direitos de terceiros. A violação destas regras pode resultar em
              suspensão ou exclusão da conta.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              3. Pagamentos e transações
            </h2>
            <p>
              Os pagamentos são processados por meios seguros oferecidos por parceiros.
              Problemas relacionados a bancos, operadoras ou intermediadores podem
              impactar a conclusão de compras. A plataforma não se responsabiliza por
              falhas externas fora do seu controle.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              4. Conteúdos e propriedade intelectual
            </h2>
            <p>
              Marcas, logos, layout, textos e imagens da plataforma pertencem ao Reuse
              Brechó Digital ou a seus parceiros e não podem ser reproduzidos sem
              autorização expressa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              5. Privacidade e proteção de dados
            </h2>
            <p>
              O tratamento de dados pessoais segue a legislação aplicável, em especial a
              Lei Geral de Proteção de Dados. Para mais detalhes, consulte a Política de
              Privacidade.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-rose-600 dark:text-rose-400 mb-2">
              6. Alterações dos termos
            </h2>
            <p>
              Estes termos podem ser atualizados periodicamente. Versões revisadas serão
              publicadas na própria plataforma, com indicação da data de atualização.
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-neutral-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-neutral-700 transition"
          >
            Voltar
          </button>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/privacy")}
              className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm hover:bg-rose-700 transition"
            >
              Ver Política de Privacidade
            </button>
            <button
              onClick={() => navigate("/delete-data")}
              className="px-4 py-2 rounded-lg border border-rose-500 text-rose-600 dark:text-rose-400 text-sm hover:bg-rose-50 dark:hover:bg-rose-900/20 transition"
            >
              Solicitar exclusão de dados
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
