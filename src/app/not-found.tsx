import type { Metadata } from "next";
import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";
import { Botao } from "@/components/marca/Botao";
import { Chip } from "@/components/marca/pecas";
import { Secao } from "@/components/marca/Secao";
import { TituloCena } from "@/components/marca/pecas";
import { MENU_PRINCIPAL } from "@/dados/navegacao";

// o Next já põe <meta name="robots" content="noindex"> na página não encontrada
export const metadata: Metadata = {
  title: "Página não encontrada",
};

/**
 * 404 de verdade (o site atual devolvia a home para qualquer endereço).
 * O export gera out/404.html; o nginx precisa de `error_page 404 /404.html`.
 */
export default function NaoEncontrada() {
  const solucoes = MENU_PRINCIPAL.find((e) => e.tipo === "grupo" && e.id === "solucoes");
  return (
    <>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Secao nome="nao-encontrada" fundo="cinema" opcoesCinema={{ grade: true, colchetes: true }} rotuladaPor="t-404">
          <div style={{ minHeight: "56svh", display: "grid", alignContent: "center", gap: 28 }}>
            <TituloCena nivel={1} id="t-404" rotulo="Erro 404 // página não encontrada" linhaFina="O endereço pode ter mudado com o site novo. Escolha um caminho abaixo ou fale com a gente.">
              Essa página não existe
            </TituloCena>
            <div className="gt-acoes">
              <Botao href="/">Ir para o início</Botao>
              <Botao href="/demonstracao" variante="secundario">
                Solicite sua demonstração
              </Botao>
            </div>
            {solucoes && solucoes.tipo === "grupo" && (
              <nav aria-label="Soluções por negócio">
                <ul className="gt-acoes" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {solucoes.itens.map((it) => (
                    <li key={it.href}>
                      <Chip href={it.href} pequeno>
                        {it.rotulo}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </Secao>
      </main>
      <Rodape />
    </>
  );
}
