import { Poppins } from "next/font/google";
import "./globals.css";

import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});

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

export default function RootLayout({ children }) {
  return (
    <html lang="pt-Ao">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
      </head>
      <body className={`${poppins.className} antialiased`}>
        {/* Header */}
        <Header />

        <main>
          {children}
        </main>

        {/* Botão WhatsApp fixo do site */}
        <WhatsAppButton phone="244924034804" size={64} />
        <Toaster
          position="top-right"
          containerStyle={{
            zIndex: 10000,
          }}
        />

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}