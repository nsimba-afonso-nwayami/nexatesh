import Hero from "@/components/home/Hero";
import Sobre from "@/components/home/Sobre";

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
    </>
  );
}
