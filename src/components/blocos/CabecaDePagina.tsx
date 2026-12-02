import type { ReactNode } from "react";
import { Trilha } from "./Trilha";
import { TituloCena } from "@/components/marca/pecas";
import { Secao } from "@/components/marca/Secao";
import type { ItemDaTrilha } from "@/lib/jsonld";

/**
 * Abertura de página INTERNA: trilha, rótulo, o h1 da página, linha-fina e os
 * botões. Sobre o fundo de cinema (escuro), como a abertura dos vídeos.
 * A home NÃO usa este bloco (tem a abertura de cinema própria).
 */
export function CabecaDePagina({
  trilha,
  rotulo,
  titulo,
  linhaFina,
  acoes,
  idTitulo = "titulo-pagina",
  children,
}: {
  /** itens depois de "Início" (o último é esta página) */
  trilha: ItemDaTrilha[];
  rotulo?: ReactNode;
  /** h1; envolva a palavra do ganho em <Ganho> */
  titulo: ReactNode;
  linhaFina?: ReactNode;
  /** botões (use <Botao>) */
  acoes?: ReactNode;
  idTitulo?: string;
  children?: ReactNode;
}) {
  return (
    <Secao nome="cabeca-da-pagina" fundo="cinema" opcoesCinema={{ grade: true, suave: true }} espaco="colada" rotuladaPor={idTitulo}>
      <div className="gt-cabeca-pagina">
        <Trilha itens={trilha} />
        <TituloCena nivel={1} rotulo={rotulo} linhaFina={linhaFina} id={idTitulo}>
          {titulo}
        </TituloCena>
        {acoes && <div className="gt-acoes gt-acoes--empilhar">{acoes}</div>}
        {children}
      </div>
    </Secao>
  );
}
