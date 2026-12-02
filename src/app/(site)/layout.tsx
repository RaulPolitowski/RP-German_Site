import { Cabecalho } from "@/components/layout/Cabecalho";
import { Rodape } from "@/components/layout/Rodape";

/**
 * Layout das páginas com cabeçalho e rodapé (quase todas). Páginas SEM menu
 * (a /links da bio do Instagram, as /lp/ de campanha) ficam no grupo (livre).
 */
export default function LayoutDoSite({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Rodape />
    </>
  );
}
