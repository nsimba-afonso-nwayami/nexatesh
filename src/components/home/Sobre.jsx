"use client";

import Link from "next/link";
import sobre from "@/assets/img/sobre.jpg";

export default function Sobre() {
  return (
    <section id="sobre" className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Imagem */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={sobre.src}
                alt="Sobre a Nexatesh"
                className="w-full h-125 object-cover"
              />
            </div>

            {/* detalhe decorativo */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-900 rounded-2xl -z-10"></div>
          </div>

          {/* Conteúdo */}
          <div>

            <h2 className="text-3xl md:text-4xl font-black text-blue-900 mb-6 leading-tight">
              Especialistas em Contabilidade e Consultoria Empresarial em Angola
            </h2>

            <p className="text-slate-700 text-base md:text-lg leading-relaxed mb-8">
              Atuamos com foco na realidade das empresas angolanas, oferecendo
              soluções de contabilidade, fiscalidade e gestão financeira adaptadas
              ao contexto local.
            </p>

            <p className="text-slate-700 text-base leading-relaxed mb-10">
              “Especialistas em contabilidade, fiscalidade e consultoria empresarial
              adaptadas à realidade das empresas angolanas.”
            </p>

            {/* pontos fortes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">

              <div className="p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
                <h3 className="text-blue-900 font-bold mb-2">
                  Experiência Local
                </h3>
                <p className="text-sm text-slate-600">
                  Conhecimento profundo do mercado angolano e sua dinâmica empresarial.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
                <h3 className="text-blue-900 font-bold mb-2">
                  Legislação Fiscal
                </h3>
                <p className="text-sm text-slate-600">
                  Domínio atualizado da legislação tributária e obrigações fiscais em Angola.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
                <h3 className="text-blue-900 font-bold mb-2">
                  PMEs & Grandes Empresas
                </h3>
                <p className="text-sm text-slate-600">
                  Atendimento personalizado para pequenas, médias e grandes empresas.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
                <h3 className="text-blue-900 font-bold mb-2">
                  Cobertura Nacional
                </h3>
                <p className="text-sm text-slate-600">
                  Atuação em Luanda e outras províncias de Angola.
                </p>
              </div>

            </div>

            {/* CTA */}
            <Link
              href="#contatos"
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 transition"
            >
              Falar com Especialista
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
