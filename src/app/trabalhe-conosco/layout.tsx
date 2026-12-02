import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trabalhe Conosco | German Tech Sistemas",
  description:
    "Quer trabalhar na German Tech? Veja como enviar seu currículo para as áreas de desenvolvimento, suporte, administrativo e comercial.",
};

export default function TrabalheConoscoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
