import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Perguntas Frequentes | German Tech Sistemas",
  description:
    "Dúvidas sobre implantação, treinamento, suporte, certificado digital, backup e contratação do sistema de gestão German Tech.",
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
