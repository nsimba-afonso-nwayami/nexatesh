"use client";

import Link from "next/link";

export default function Empresas() {
  const empresas = [
    {
      title: "Pequenas Empresas",
      description:
        "Suporte contábil e fiscal para negócios em fase de crescimento e estruturação.",
      icon: "fa-store",
    },
    {
      title: "Médias Empresas",
      description:
        "Gestão financeira estratégica e acompanhamento contínuo para empresas em expansão.",
      icon: "fa-building",
    },
    {
      title: "Grandes Empresas",
      description:
        "Soluções robustas para estruturas corporativas complexas e alta exigência fiscal.",
      icon: "fa-city",
    },
    {
      title: "Comércio",
      description:
        "Acompanhamento fiscal e contábil adaptado ao setor comercial e suas operações.",
      icon: "fa-cart-shopping",
    },
    {
      title: "Prestação de Serviços",
      description:
        "Organização financeira e conformidade legal para empresas prestadoras de serviços.",
      icon: "fa-briefcase",
    },
    {
      title: "Construção Civil",
      description:
        "Gestão contábil especializada para obras, contratos e controlo financeiro do setor.",
      icon: "fa-hard-hat",
    },
    {
      title: "Saúde",
      description:
        "Suporte empresarial para clínicas, farmácias e instituições do setor da saúde.",
      icon: "fa-hospital",
    },
    {
      title: "Educação",
      description:
        "Soluções para escolas, centros de formação e instituições educacionais privadas.",
      icon: "fa-graduation-cap",
    },
    {
      title: "Tecnologia",
      description:
        "Apoio estratégico para empresas inovadoras e negócios digitais em crescimento.",
      icon: "fa-laptop-code",
    },
    {
      title: "Transportes",
      description:
        "Gestão financeira e apoio fiscal para operadores logísticos e transportadoras.",
      icon: "fa-truck",
    },
  ];

  return (
    <section id="empresas-que-atendemos" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Empresas que Atendemos
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Soluções para Diferentes Setores e Dimensões Empresariais
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Atuamos com empresas de vários segmentos e portes, oferecendo
            serviços contábeis e consultoria empresarial adaptados às
            necessidades específicas de cada negócio.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {empresas.map((item, index) => (
            <div
              key={index}
              className="group bg-neutral-50 border border-neutral-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
            >
              {/* Ícone */}
              <div className="w-14 h-14 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-indigo-500 group-hover:bg-blue-900 group-hover:text-white group-hover:border-blue-900 transition-all duration-300 mb-5">
                <i className={`fas ${item.icon} text-xl`}></i>
              </div>

              <h3 className="text-blue-900 font-bold text-base mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-neutral-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="#contatos"
            className="inline-block bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10"
          >
            Solicitar Atendimento
          </Link>
        </div>
      </div>
    </section>
  );
}
