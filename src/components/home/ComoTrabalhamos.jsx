"use client";

import Link from "next/link";

export default function ComoTrabalhamos() {
  const etapas = [
    {
      title: "Diagnóstico Inicial",
      description:
        "Analisamos a situação atual da sua empresa, identificando necessidades fiscais, contábeis e oportunidades de melhoria.",
      icon: "fa-magnifying-glass-chart",
      number: "01",
    },
    {
      title: "Organização Documental",
      description:
        "Estruturamos toda a documentação financeira, administrativa e contábil para garantir controlo e segurança.",
      icon: "fa-folder-open",
      number: "02",
    },
    {
      title: "Regularização Fiscal",
      description:
        "Corrigimos pendências fiscais e asseguramos o cumprimento das obrigações legais junto aos órgãos competentes.",
      icon: "fa-file-circle-check",
      number: "03",
    },
    {
      title: "Acompanhamento Contínuo",
      description:
        "Mantemos suporte estratégico permanente com relatórios, orientação e monitorização constante do negócio.",
      icon: "fa-chart-line",
      number: "04",
    },
  ];

  return (
    <section
      id="como-trabalhamos"
      className="py-24 lg:py-32 bg-neutral-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Como Trabalhamos
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Um Processo Claro, Estratégico e Seguro
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Nossa metodologia garante organização, conformidade fiscal e
            acompanhamento contínuo para que sua empresa cresça com segurança
            e tranquilidade.
          </p>
        </div>

        {/* Timeline / Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">

          {etapas.map((item, index) => (
            <div
              key={index}
              className="relative group bg-white border border-neutral-200 rounded-2xl p-8 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
            >
              {/* Número */}
              <span className="absolute top-6 right-6 text-4xl font-black text-blue-900/5 group-hover:text-blue-900/10 transition-all duration-300">
                {item.number}
              </span>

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
            Começar Agora
          </Link>
        </div>

      </div>
    </section>
  );
}
