import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-slate-50 mt-20 relative overflow-hidden">
      {/* Linha de detalhe superior */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Coluna 1: Marca */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-1 mb-6 group w-fit">
              <span className="text-2xl font-black tracking-tighter text-white uppercase">
                NEXATESH
              </span>
              <span className="h-2 w-2 rounded-full bg-indigo-500 mt-2"></span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Especialistas em contabilidade estratégica e gestão fiscal para o mercado angolano. 
              Comprometidos com a transparência e o crescimento sustentável do seu negócio.
            </p>
          </div>

          {/* Coluna 2: Navegação (Sem UL/LI e sem linhas decorativas) */}
          <div className="md:col-span-3">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-70">
              Links Rápidos
            </h3>
            <div className="flex flex-col gap-4 text-sm">
              <Link href="/#sobre" className="text-slate-300 hover:text-indigo-400 transition-colors duration-300">
                Sobre a Empresa
              </Link>
              <Link href="/#servicos" className="text-slate-300 hover:text-indigo-400 transition-colors duration-300">
                Nossos Serviços
              </Link>
              <Link href="/#diferenciais" className="text-slate-300 hover:text-indigo-400 transition-colors duration-300">
                Diferenciais
              </Link>
              <Link href="/#contatos" className="text-slate-300 hover:text-indigo-400 transition-colors duration-300">
                Contactos
              </Link>
            </div>
          </div>

          {/* Coluna 3: Contactos */}
          <div className="md:col-span-4">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-70">
              Atendimento
            </h3>
            <div className="flex flex-col gap-5">
              <a href="tel:+244923000000" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-indigo-600 transition-all">
                  <i className="fas fa-phone text-indigo-400 group-hover:text-white text-sm"></i>
                </div>
                <span className="text-sm text-slate-200 group-hover:text-indigo-400 transition-colors">+244 923 000 000</span>
              </a>

              <a href="mailto:contacto@nexatesh.com" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-indigo-600 transition-all">
                  <i className="fas fa-envelope text-indigo-400 group-hover:text-white text-sm"></i>
                </div>
                <span className="text-sm text-slate-200 group-hover:text-indigo-400 transition-colors">contacto@nexatesh.com</span>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                  <i className="fas fa-map-marker-alt text-indigo-400 text-sm"></i>
                </div>
                <span className="text-sm text-slate-200">Luanda, Angola</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rodapé Final */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-slate-400 tracking-wide text-center md:text-left">
            &copy; {currentYear} <span className="text-white font-semibold">NEXATESH PREMIUM</span>. Todos os direitos reservados.
          </p>

          {/* Redes Sociais */}
          <div className="flex gap-3">
            {['fa-facebook-f', 'fa-instagram', 'fa-linkedin-in', 'fa-whatsapp'].map((icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:bg-indigo-600 hover:border-indigo-500 hover:-translate-y-1 transition-all duration-300"
              >
                <i className={`fab ${icon} text-sm`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}