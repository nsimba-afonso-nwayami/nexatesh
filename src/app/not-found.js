import Link from "next/link";

// SEO Simples para página 404
export const metadata = {
  title: "Página não encontrada | Nexatesh",
  description: "A página que você procura não existe ou foi movida.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl mx-auto text-center">

        {/* Número 404 */}
        <p className="text-indigo-500 font-black text-7xl md:text-9xl leading-none mb-6">
          404
        </p>

        {/* Título */}
        <h1 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
          Página não encontrada
        </h1>

        {/* Descrição */}
        <p className="text-neutral-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          A página que procura não existe, foi removida ou o endereço
          pode ter sido alterado. Continue a navegar e encontre a
          solução ideal para a sua empresa.
        </p>

        {/* Botões */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10 min-w-55"
          >
            <i className="fas fa-house"></i>
            Voltar ao Início
          </Link>

          <Link
            href="/#contatos"
            className="inline-flex items-center justify-center gap-3 bg-white text-blue-900 border border-neutral-200 px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:border-indigo-500 hover:text-indigo-500 hover:-translate-y-1 transition-all duration-300 min-w-55"
          >
            <i className="fas fa-headset"></i>
            Falar Connosco
          </Link>

        </div>

      </div>
    </section>
  );
}