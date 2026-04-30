"use client";

import { useState } from "react";
import Link from "next/link";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Fazem abertura de empresas?",
      answer:
        "Sim. Prestamos todo o suporte necessário para constituição de empresas em Angola, incluindo documentação, registos legais, licenciamento e enquadramento fiscal adequado ao seu negócio.",
    },
    {
      question: "Ajudam com INSS e IRT?",
      answer:
        "Sim. Fazemos o acompanhamento completo das obrigações relacionadas ao INSS, IRT e demais encargos laborais, garantindo conformidade e segurança para a sua empresa.",
    },
    {
      question: "Prestam consultoria para IVA?",
      answer:
        "Sim. Oferecemos consultoria especializada para enquadramento, apuramento, regularização e cumprimento das obrigações relacionadas ao IVA.",
    },
    {
      question: "Atendem fora de Luanda?",
      answer:
        "Sim. Atuamos em Luanda e prestamos suporte remoto e estratégico para empresas em várias províncias de Angola, com acompanhamento eficiente e personalizado.",
    },
    {
      question: "Trabalham com empresas pequenas?",
      answer:
        "Sim. Atendemos desde pequenas e médias empresas até grandes grupos empresariais, sempre com soluções adaptadas à realidade de cada negócio.",
    },
    {
      question: "Fazem regularização fiscal?",
      answer:
        "Sim. Identificamos pendências fiscais, corrigimos irregularidades e estruturamos um plano completo de regularização tributária e documental.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="perguntas-frequentes" className="py-24 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Perguntas Frequentes
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Dúvidas Frequentes dos Nossos Clientes
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Respondemos às principais questões sobre contabilidade, fiscalidade,
            legalização empresarial e apoio estratégico para empresas em Angola.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-neutral-200 rounded-2xl overflow-hidden bg-neutral-50"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between text-left p-6 font-semibold text-blue-900 hover:bg-white transition-all duration-300"
              >
                <span className="text-base md:text-lg">{faq.question}</span>

                <i
                  className={`fas ${
                    openIndex === index ? "fa-minus" : "fa-plus"
                  } text-indigo-500 text-sm transition-all duration-300`}
                ></i>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 px-6 pb-6" : "max-h-0 px-6"
                }`}
              >
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="#contatos"
            className="inline-block bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10"
          >
            Tirar Mais Dúvidas
          </Link>
        </div>
      </div>
    </section>
  );
}
