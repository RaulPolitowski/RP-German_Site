import type { Metadata } from "next";
import Image from "next/image";
import { WHATSAPP_COMERCIAL } from "@/lib/contatos";

export const metadata: Metadata = {
  title: "Página não encontrada | German Tech Sistemas",
  robots: { index: false, follow: true },
};

export default function NaoEncontrada() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-purple-50 flex flex-col items-center justify-center text-center px-5 py-16">
      <a href="/" className="mb-10">
        <Image src="/images/logo.png" alt="German Tech Sistemas" width={240} height={43} className="h-10 w-auto" priority />
      </a>
      <p className="text-purple-700 font-extrabold tracking-widest text-sm mb-3">ERRO 404</p>
      <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Página não encontrada</h1>
      <p className="text-gray-600 text-lg max-w-lg mb-8">
        O endereço que você abriu não existe ou mudou de lugar. Escolha um caminho abaixo.
      </p>
      <nav aria-label="Caminhos" className="flex flex-wrap justify-center gap-3">
        <a href="/" className="border-2 border-purple-600 bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-3 rounded-xl">Ir para o início</a>
        <a href="/planos.html" className="border-2 border-purple-300 text-purple-700 font-bold px-6 py-3 rounded-xl hover:bg-purple-50">Planos e Módulos</a>
        <a href="/faq.html" className="border-2 border-purple-300 text-purple-700 font-bold px-6 py-3 rounded-xl hover:bg-purple-50">Perguntas Frequentes</a>
        <a href={WHATSAPP_COMERCIAL} className="border-2 border-purple-300 text-purple-700 font-bold px-6 py-3 rounded-xl hover:bg-purple-50">Falar com a equipe</a>
      </nav>
    </main>
  );
}
