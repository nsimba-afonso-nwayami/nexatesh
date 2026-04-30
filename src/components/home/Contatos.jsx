"use client";

import Link from "next/link";

export default function Contatos() {
  const contatos = [
    {
      title: "WhatsApp",
      value: "+244 923 000 000",
      link: "https://wa.me/244923000000",
      icon: "fa-whatsapp",
      type: "fab",
    },
    {
      title: "Telefone",
      value: "+244 923 000 000",
      link: "tel:+244923000000",
      icon: "fa-phone",
      type: "fas",
    },
    {
      title: "Email",
      value: "contacto@nexatesh.com",
      link: "mailto:contacto@nexatesh.com",
      icon: "fa-envelope",
      type: "fas",
    },
    {
      title: "Endereço",
      value: "Luanda, Angola",
      link: "#",
      icon: "fa-location-dot",
      type: "fas",
    },
  ];

  const redesSociais = [
    {
      icon: "fa-facebook-f",
      link: "#",
      name: "Facebook",
    },
    {
      icon: "fa-instagram",
      link: "#",
      name: "Instagram",
    },
    {
      icon: "fa-linkedin-in",
      link: "#",
      name: "LinkedIn",
    },
  ];

  return (
    <section id="contatos" className="py-24 lg:py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl mb-16">
          <p className="text-indigo-500 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            Contactos
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight tracking-tight mb-6">
            Fale com a Nossa Equipa
          </h2>

          <p className="text-neutral-600 text-lg leading-relaxed">
            Estamos prontos para apoiar a sua empresa com soluções contábeis,
            fiscais e empresariais adaptadas à realidade do mercado angolano.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Informações */}
          <div className="space-y-6">
            {contatos.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : "_self"}
                className="group flex items-center gap-5 bg-white border border-neutral-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-indigo-500 group-hover:bg-blue-900 group-hover:text-white group-hover:border-blue-900 transition-all duration-300">
                  <i className={`${item.type} ${item.icon} text-xl`}></i>
                </div>

                <div>
                  <p className="text-sm text-neutral-500 mb-1">{item.title}</p>

                  <h3 className="text-blue-900 font-bold text-base">
                    {item.value}
                  </h3>
                </div>
              </a>
            ))}

            {/* Redes Sociais */}
            <div className="pt-4">
              <h3 className="text-blue-900 font-bold text-lg mb-5">
                Redes Sociais
              </h3>

              <div className="flex gap-4">
                {redesSociais.map((rede, index) => (
                  <a
                    key={index}
                    href={rede.link}
                    target="_blank"
                    className="w-12 h-12 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-indigo-500 hover:bg-blue-900 hover:text-white hover:border-blue-900 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                    aria-label={rede.name}
                  >
                    <i className={`fab ${rede.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="rounded-2xl overflow-hidden border border-neutral-200 shadow-lg min-h-125">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d252306.15741602468!2d13.11928811054138!3d-8.853157023728897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f15cdc8d2c7d%3A0x850c1c5c5ecc5a92!2sLuanda!5e0!3m2!1spt-PT!2sao!4v1777542596692!5m2!1spt-PT!2sao"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Nexatesh"
              className="min-h-125"
            ></iframe>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="https://wa.me/244923000000"
            target="_blank"
            className="inline-flex items-center gap-3 bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-sm uppercase tracking-widest hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-blue-900/10"
          >
            <i className="fab fa-whatsapp text-lg"></i>
            Falar no WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
