"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "/" },
    { name: "Sobre", href: "/#sobre" },
    { name: "Serviços", href: "/#servicos" },
    { name: "Diferenciais", href: "/#diferenciais" },
    { name: "Empresas", href: "/#empresas-que-atendemos" },
    { name: "Como Trabalhamos", href: "/#como-trabalhamos" },
    { name: "FAQ", href: "/#perguntas-frequentes" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-50/95 backdrop-blur-md border-b border-blue-900/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-1 group"
          >
            <span className="text-2xl font-black text-blue-900 tracking-tighter transition-colors group-hover:text-blue-800">
              NEXATESH
            </span>
            <span className="h-2 w-2 rounded-full bg-indigo-500 mt-2"></span>
          </Link>

          {/* Botão Mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-blue-900 p-2 focus:outline-none"
            aria-label="Menu"
          >
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"} text-2xl transition-transform duration-300 ${menuOpen ? "rotate-90" : ""}`}></i>
          </button>

          {/* Navegação Desktop & Mobile */}
          <nav
            className={`
              absolute lg:static
              top-20 left-0 w-full lg:w-auto
              bg-slate-50 lg:bg-transparent
              border-b lg:border-0 border-blue-900/5
              shadow-xl lg:shadow-none
              overflow-hidden transition-all duration-500 ease-in-out
              ${menuOpen ? "max-h-125 opacity-100 py-8 lg:py-0" : "max-h-0 lg:max-h-full opacity-0 lg:opacity-100"}
            `}
          >
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 px-6 lg:px-0">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-blue-900 font-semibold text-sm uppercase tracking-wider hover:text-indigo-500 transition-colors duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* CTA Button */}
              <Link
                href="/#contatos"
                className="bg-blue-900 text-slate-50 px-6 py-2.5 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-900/20 transition-all duration-300 active:scale-95 mt-4 lg:mt-0"
                onClick={() => setMenuOpen(false)}
              >
                Falar com Consultor
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
