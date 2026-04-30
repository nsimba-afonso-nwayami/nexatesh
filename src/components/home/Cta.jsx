"use client";

import Link from "next/link";

export default function Cta() {
  return (
    <section className="py-24 lg:py-32 bg-blue-900 relative overflow-hidden">
      {/* detalhe decorativo superior */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-indigo-400/60 to-transparent"></div>

      {/* detalhe decorativo de fundo */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="text-center">
          {/* título */}
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-6">
            Sua empresa está fiscalmente organizada?
          </h2>

          {/* descrição */}
          <p className="text-slate-200 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
            Evite problemas fiscais, reduza riscos tributários e mantenha o
            crescimento sustentável do seu negócio com acompanhamento
            profissional e estratégico.
          </p>

          {/* botão */}
          <Link
            href="#contatos"
            className="inline-flex items-center gap-3 bg-white text-blue-900 px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-slate-100 hover:-translate-y-1 transition-all duration-300 shadow-xl"
          >
            <i className="fas fa-arrow-right"></i>
            Entrar em Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
