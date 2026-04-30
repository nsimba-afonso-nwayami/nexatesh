"use client";

import Link from "next/link";

export default function Servicos() {
  const servicos = [
    {
      title: "Contabilidade Geral",
      description:
        "Registo, organização e controlo financeiro completo para garantir segurança e conformidade empresarial.",
      icon: "fa-calculator",
    },
    {
      title: "Consultoria Fiscal",
      description:
        "Orientação estratégica para reduzir riscos tributários e assegurar o cumprimento das obrigações legais.",
      icon: "fa-file-invoice-dollar",
    },
    {
      title: "Processamento Salarial",
      description:
        "Gestão eficiente de salários, folhas de pagamento e obrigações laborais com total precisão.",
      icon: "fa-money-check-dollar",
    },
    {
      title: "Constituição de Empresas",
      description:
        "Acompanhamento completo na criação e formalização legal da sua empresa em Angola.",
      icon: "fa-building",
    },
    {
      title: "Licenciamento Empresarial",
      description:
        "Obtenção de licenças e regularização documental para o funcionamento seguro do seu negócio.",
      icon: "fa-id-card",
    },
    {
      title: "Gestão de Recursos Humanos",
      description:
        "Organização administrativa, contratos, admissões e suporte estratégico de RH.",
      icon: "fa-users",
    },
    {
      title: "Declarações Fiscais",
      description:
        "Preparação e submissão correta de declarações fiscais dentro dos prazos exigidos.",
      icon: "fa-file-signature",
    },
    {
      title: "Planeamento Tributário",
      description:
        "Estratégias inteligentes para otimização fiscal e melhor gestão financeira da empresa.",
      icon: "fa-chart-pie",
    },
  ];

  return (
    <section
      id="servicos"
      className="py-24 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Nossos Serviços
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Soluções Contábeis e Empresariais para Empresas Angolanas
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Oferecemos serviços estratégicos de contabilidade, fiscalidade
            e gestão empresarial para garantir segurança, crescimento e
            conformidade legal para o seu negócio.
          </p>
        </div>

        {/* Grid Serviços */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {servicos.map((servico, index) => (
            <div
              key={index}
              className="group bg-neutral-50 border border-neutral-200 rounded-2xl p-7 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
            >
              {/* Ícone */}
              <div className="w-14 h-14 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-indigo-500 group-hover:bg-blue-900 group-hover:text-white group-hover:border-blue-900 transition-all duration-300 mb-6">
                <i className={`fas ${servico.icon} text-xl`}></i>
              </div>

              <h3 className="text-blue-900 font-bold text-lg mb-3 leading-snug">
                {servico.title}
              </h3>

              <p className="text-neutral-500 text-sm leading-relaxed">
                {servico.description}
              </p>
            </div>
          ))}

        </div>

        {/* CTA Final */}
        <div className="mt-16 text-center">
          <Link
            href="#contatos"
            className="inline-block bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10"
          >
            Solicitar Consultoria
          </Link>
        </div>

      </div>
    </section>
  );
}
