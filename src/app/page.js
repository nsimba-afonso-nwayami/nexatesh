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
  metadataBase: new URL("https://nexatesh.vercel.app"),

  title: {
    default: "NEXATESH  | Contabilidade e Consultoria Fiscal em Angola",
    template: "%s | NEXATESH ",
  },

  description:
    "Empresa especializada em contabilidade, consultoria fiscal, processamento salarial, abertura de empresas, gestão financeira e apoio fiscal em Angola. Atendimento profissional para empresas de todos os portes.",

  keywords: [
    "contabilidade em Angola",
    "empresa de contabilidade Luanda",
    "consultoria fiscal Angola",
    "contabilista em Luanda",
    "abertura de empresas Angola",
    "processamento salarial Angola",
    "gestão financeira empresas",
    "consultoria empresarial Angola",
    "apoio fiscal Angola",
    "declarações fiscais Angola",
    "INSS Angola",
    "IRT Angola",
    "IVA Angola",
    "planeamento tributário Angola",
    "auditoria empresarial Angola",
  ],

  authors: [
    {
      name: "NEXATESH ",
    },
  ],

  creator: "NEXATESH ",
  publisher: "NEXATESH ",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  category: "business",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://nexatesh.vercel.app",
  },

  openGraph: {
    title: "NEXATESH  | Contabilidade e Consultoria Fiscal em Angola",
    description:
      "Especialistas em contabilidade, fiscalidade, abertura de empresas e gestão financeira para empresas em Angola.",
    url: "https://nexatesh.vercel.app",
    siteName: "NEXATESH ",
    locale: "pt_AO",
    type: "website",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NEXATESH - Contabilidade em Angola",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nome da Empresa | Contabilidade e Consultoria Fiscal em Angola",
    description:
      "Contabilidade profissional, consultoria fiscal e gestão financeira para empresas em Angola.",
    images: ["/og-image.jpg"],
  },

  verification: {
    google: "SEU_CODIGO_GOOGLE_SEARCH_CONSOLE",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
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
