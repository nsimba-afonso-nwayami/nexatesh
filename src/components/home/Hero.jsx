"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import heroBg1 from "@/assets/img/hero1.jpg";
import heroBg2 from "@/assets/img/hero2.jpg";
import heroBg3 from "@/assets/img/hero3.jpg";

import Link from "next/link";

export default function Hero() {
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  const slides = [
    {
      image: heroBg1,
      title: "Contabilidade e Consultoria Fiscal Estratégica em Angola",
      subtitle:
        "Segurança jurídica e organização financeira para empresas que buscam liderança e conformidade total.",
    },
    {
      image: heroBg2,
      title: "Decisões Baseadas em Dados para o seu Negócio",
      subtitle:
        "Otimize seus impostos e impulsione seus resultados com nossa gestão financeira de alta performance.",
    },
    {
      image: heroBg3,
      title: "Soluções Modernas para Desafios Complexos",
      subtitle:
        "Reduza riscos fiscais e foque no que realmente importa: o crescimento sustentável da sua empresa.",
    },
  ];

  if (!domLoaded) return <section className="h-screen bg-blue-900" />;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-blue-900">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* Adicionado justify-center para centralizar horizontalmente */}
            <div className="relative h-screen w-full flex items-center justify-center">
              
              {/* Imagem com animação Ken Burns */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={slide.image.src}
                  alt="Nexatesh Premium"
                  className="w-full h-full object-cover animate-ken-burns"
                />
              </div>

              {/* Overlay Sólido */}
              <div className="absolute inset-0 bg-black/70"></div>

              {/* Conteúdo Centralizado */}
              <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col items-center text-center">
                <div className="max-w-4xl">

                  <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
                    {slide.title}
                  </h1>

                  <p className="text-slate-200 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href="#contatos"
                      className="bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 transition-all duration-300 shadow-lg min-w-60"
                    >
                      Solicitar Consultoria
                    </Link>

                    <a
                      href="https://wa.me/244900000000"
                      target="_blank"
                      className="flex items-center justify-center gap-3 bg-indigo-500 text-white px-8 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-indigo-600 transition-all duration-300 shadow-lg min-w-60"
                    >
                      <i className="fab fa-whatsapp text-lg"></i>
                      Falar no WhatsApp
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background: #6366f1 !important;
          opacity: 1;
        }
        @keyframes ken-burns {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s ease infinite alternate;
        }
      `}</style>
    </section>
  );
}
