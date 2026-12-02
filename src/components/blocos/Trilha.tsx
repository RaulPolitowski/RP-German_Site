import { JsonLd } from "@/components/seo/JsonLd";
import { trilha, type ItemDaTrilha } from "@/lib/jsonld";

/**
 * Trilha de navegação ("Início / Restaurantes e bares") visível + BreadcrumbList.
 * O último item é a página atual (sem link).
 */
export function Trilha({ itens }: { itens: ItemDaTrilha[] }) {
  const completa = itens[0]?.caminho === "/" ? itens : [{ nome: "Início", caminho: "/" }, ...itens];
  return (
    <nav className="gt-trilha" aria-label="Você está em">
      <ol>
        {completa.map((it, i) =>
          i === completa.length - 1 ? (
            <li key={it.caminho} aria-current="page">
              {it.nome}
            </li>
          ) : (
            <li key={it.caminho}>
              <a href={it.caminho}>{it.nome}</a>
            </li>
          ),
        )}
      </ol>
      <JsonLd dados={trilha(completa)} />
    </nav>
  );
}
