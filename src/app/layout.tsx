import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import { RastreioDeOrigem } from "@/components/layout/RastreioDeOrigem";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizacao } from "@/lib/jsonld";
import { DESCRICAO_PADRAO, IMAGEM_OG_PADRAO, NOME_SITE, URL_SITE } from "@/lib/site";
import { MotorDeMovimento } from "@/movimento/MotorDeMovimento";

/*
 * Fontes: arquivos próprios em public/fontes (ver src/estilos/fontes.css).
 * Só a Montserrat tem preload (é a do texto principal); a mono carrega quando
 * um rótulo aparece. Trocou o arquivo da fonte? Troque o nome aqui também.
 */
const FONTE_PRINCIPAL = "/fontes/montserrat-latin-v1.woff2";

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE),
  title: { default: `${NOME_SITE} | Sistema de gestão para o seu negócio`, template: `%s | ${NOME_SITE}` },
  description: DESCRICAO_PADRAO,
  applicationName: NOME_SITE,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: NOME_SITE,
    images: [IMAGEM_OG_PADRAO],
  },
  twitter: { card: "summary_large_image" },
  // Search Console, propriedade https://germantech.com.br/ da conta do Raul (03/12/2026). Não remover:
  // sem a etiqueta, a verificação cai.
  verification: { google: "Uy5Ae3q2lWUAz5h_ZhhEzFqSMa0iZWdN5KpOCVVI3UU" },
};

export const viewport: Viewport = {
  themeColor: "#0b091a",
  colorScheme: "dark",
};

export default function RaizDoSite({ children }: { children: React.ReactNode }) {
  preload(FONTE_PRINCIPAL, { as: "font", type: "font/woff2", crossOrigin: "anonymous", fetchPriority: "high" });
  return (
    <html lang="pt-BR" data-tema="escuro" suppressHydrationWarning>
      <body>
        {children}
        <JsonLd dados={organizacao()} />
        <MotorDeMovimento />
        <RastreioDeOrigem />
      </body>
    </html>
  );
}
