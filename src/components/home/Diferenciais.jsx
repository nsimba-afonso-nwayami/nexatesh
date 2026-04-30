"use client";

import Link from "next/link";

export default function Diferenciais() {
  const diferenciais = [
    {
      title: "Legislação Angolana",
      description:
        "Conhecimento profundo da legislação fiscal, tributária e empresarial aplicada ao mercado angolano.",
      icon: "fa-scale-balanced",
    },
    {
      title: "Atendimento Personalizado",
      description:
        "Suporte rápido, próximo e adaptado às necessidades específicas de cada empresa e setor.",
      icon: "fa-headset",
    },
    {
      title: "Suporte Presencial e Remoto",
      description:
        "Atendimento flexível em Luanda e outras províncias, com acompanhamento físico e digital.",
      icon: "fa-laptop-house",
    },
    {
      title: "Equipa Qualificada",
      description:
        "Profissionais experientes em contabilidade, fiscalidade, consultoria e gestão empresarial.",
      icon: "fa-user-tie",
    },
    {
      title: "Segurança e Confidencialidade",
      description:
        "Proteção total das informações financeiras e empresariais com ética e responsabilidade.",
      icon: "fa-shield-halved",
    },
    {
      title: "Acompanhamento Contínuo",
      description:
        "Monitorização constante das obrigações fiscais e suporte estratégico para crescimento sustentável.",
      icon: "fa-chart-line",
    },
  ];

  return (
    <section
      id="diferenciais"
      className="py-24 lg:py-32 bg-neutral-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Diferenciais
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Porque Empresas Escolhem a NEXATESH
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Mais do que serviços contábeis, oferecemos confiança,
            proximidade e soluções estratégicas adaptadas à realidade
            empresarial angolana.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {diferenciais.map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-neutral-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
            >
              {/* Ícone */}
              <div className="w-14 h-14 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-indigo-500 group-hover:bg-blue-900 group-hover:text-white group-hover:border-blue-900 transition-all duration-300 mb-6">
                <i className={`fas ${item.icon} text-xl`}></i>
              </div>

              <h3 className="text-blue-900 font-bold text-lg mb-3">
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
            Falar com um Especialista
          </Link>
        </div>

      </div>
    </section>
  );
}
