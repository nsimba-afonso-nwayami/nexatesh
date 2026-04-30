import Hero from "@/components/home/Hero";
import Sobre from "@/components/home/Sobre";
import Servicos from "@/components/home/Servicos";
import Diferenciais from "@/components/home/Diferenciais";
import Empresas from "@/components/home/Empresas";
import ComoTrabalhamos from "@/components/home/ComoTrabalhamos";
import Faq from "@/components/home/Faq";
import Contatos from "@/components/home/Contatos";
import Cta from "@/components/home/Cta";

// SEO GLOBAL DO SITE
export const metadata = {
  title: "Nexatexh",
  description: "Site da empresa de contabilidade Nexatesh",
};

export default function Home() {
  return (
    <>
     <Hero />
     <Sobre />
     <Servicos />
     <Diferenciais />
     <Empresas />
     <ComoTrabalhamos />
     <Faq />
     <Contatos/>
     <Cta/>
    </>
  );
}
