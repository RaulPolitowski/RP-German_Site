/**
 * Escreve dados estruturados (JSON-LD) na página. Os objetos vêm de src/lib/jsonld.ts.
 *   <JsonLd dados={[aplicativo({...}), videoObjeto(video, "/planos")]} />
 */
export function JsonLd({ dados }: { dados: object | object[] }) {
  const lista = Array.isArray(dados) ? dados : [dados];
  return (
    <>
      {lista.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          // "<" escapado: um texto com </script> não fecha a tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
