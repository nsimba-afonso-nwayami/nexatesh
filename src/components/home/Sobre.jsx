"use client";

import Link from "next/link";
import sobre from "@/assets/img/sobre.jpg";

export default function Sobre() {
  const diferenciais = [
    {
      title: "Experiência Local",
      desc: "Conhecimento profundo do mercado angolano e sua dinâmica empresarial.",
      icon: "fa-landmark",
    },
    {
      title: "Legislação Fiscal",
      desc: "Domínio atualizado da legislação tributária e obrigações fiscais em Angola.",
      icon: "fa-gavel",
    },
    {
      title: "Soluções Escalonáveis",
      desc: "Atendimento personalizado para PMEs e grandes grupos corporativos.",
      icon: "fa-chart-line",
    },
    {
      title: "Cobertura Nacional",
      desc: "Atuação estratégica em Luanda e suporte nas principais províncias.",
      icon: "fa-map-marked-alt",
    },
  ];

  return (
    <section
      id="sobre"
      className="bg-neutral-50 py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Lado Esquerdo: Apenas a Imagem */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={sobre.src}
                alt="Sobre a Nexatesh"
                className="w-full h-125 object-cover"
              />
            </div>
          </div>

          {/* Lado Direito: Conteúdo */}
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-8 leading-tight tracking-tight">
              Especialistas em Contabilidade e Consultoria Empresarial em Angola
            </h2>

            <div className="space-y-6 mb-12">
              <p className="text-neutral-600 text-lg leading-relaxed">
                Atuamos com foco na realidade das empresas angolanas, oferecendo
                soluções de contabilidade, fiscalidade e gestão financeira
                adaptadas ao contexto local e às exigências do mercado atual.
              </p>

              <p className="text-neutral-500 text-base leading-relaxed italic border-l-4 border-indigo-500 pl-6">
                “Especialistas em contabilidade, fiscalidade e consultoria
                empresarial adaptadas à realidade das empresas angolanas.”
              </p>
            </div>

            {/* Grid de Diferenciais com Ícones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {diferenciais.map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="shrink-0 w-12 h-12 rounded-lg bg-white border border-neutral-200 shadow-sm flex items-center justify-center text-indigo-600 group-hover:bg-blue-900 group-hover:text-white transition-all duration-300">
                    <i className={`fas ${item.icon} text-lg`}></i>
                  </div>
                  <div>
                    <h3 className="text-blue-900 font-bold text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-neutral-500 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Final */}
            <Link
              href="#contatos"
              className="inline-block bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10"
            >
              Falar com Especialista
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
