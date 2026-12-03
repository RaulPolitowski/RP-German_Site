import { Icone, type NomeIcone } from "@/components/marca/Icone";
import { Logo } from "@/components/marca/Logo";
import { RODAPE_LEGAL, RODAPE_NAVEGACAO } from "@/dados/navegacao";
import { linkComercial, linkSetor } from "@/lib/comercial";
import { contatos, setor } from "@/lib/dados";
import { ANO_DO_BUILD } from "@/lib/site";

const ORIGEM = "Rodapé";

/**
 * Rodapé: contatos POR SETOR com horário (comercial 8h–18h; suporte até 22h),
 * navegação, redes e links legais. Tudo vem de src/dados/contatos.json e
 * navegacao.ts. Sempre escuro (fundo-papel).
 */
export function Rodape() {
  const comercial = setor("comercial");
  const suporte = setor("suporte");
  const financeiro = setor("financeiro");
  const e = contatos.empresa.endereco;

  return (
    <footer className="gt-rodape" data-tema="escuro">
      <div className="gt-rodape__grade">
        <div className="gt-rodape__marca">
          <a href="/" aria-label="German Tech — página inicial" style={{ display: "inline-block" }}>
            <Logo decorativa largura={170} />
          </a>
          <p>Sistema de gestão desde 2010, com equipe própria que configura, treina e atende.</p>
          <p>
            {e.logradouro}, {e.bairro}, {e.cidade} ({e.uf})
          </p>
        </div>

        <div>
          <h2 className="gt-rotulo">Ainda não é cliente</h2>
          <div className="gt-rodape__setor">
            <h3>{comercial.nome}</h3>
            {comercial.horario && (
              <p className="gt-rodape__horario">
                {capitalizar(comercial.horario.dias)}, {comercial.horario.texto}
              </p>
            )}
            <ul>
              {"whatsapp" in comercial && comercial.whatsapp && (
                <li>
                  <a href={linkComercial(ORIGEM, "Quero falar com o comercial.")} target="_blank" rel="noopener" data-contato="comercial" data-origem={ORIGEM}>
                    <Icone nome="whatsapp" />
                    WhatsApp {comercial.whatsapp.exibicao}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              )}
              {"telefone" in comercial && comercial.telefone && (
                <li>
                  <a href={`tel:${comercial.telefone.numero}`}>
                    <Icone nome="telefone" />
                    {comercial.telefone.exibicao}
                  </a>
                </li>
              )}
              {"email" in comercial && comercial.email?.valor && !comercial.email.confirmar && (
                <li>
                  <a href={`mailto:${comercial.email.valor}`}>
                    <Icone nome="email" />
                    {comercial.email.valor}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="gt-rotulo">Já é cliente</h2>
          {[suporte, financeiro].map((s) => (
            <div key={s.id} className="gt-rodape__setor">
              <h3>{s.nome}</h3>
              {s.horario && <p className="gt-rodape__horario">{capitalizar(s.horario.texto)}</p>}
              {"whatsapp" in s && s.whatsapp && (
                <ul>
                  <li>
                    <a
                      href={linkSetor(s.id as "suporte" | "financeiro", ORIGEM, s.id === "suporte" ? "Preciso de suporte." : "Preciso falar com o financeiro.")}
                      target="_blank"
                      rel="noopener"
                      data-contato={s.id}
                      data-origem={ORIGEM}
                    >
                      <Icone nome="whatsapp" />
                      WhatsApp {s.whatsapp.exibicao}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                </ul>
              )}
            </div>
          ))}
          <ul style={{ marginTop: 12 }}>
            <li>
              <a href="/area-do-cliente">
                <Icone nome="usuario" />
                Área do cliente
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="gt-rotulo">German Tech</h2>
          <ul>
            {RODAPE_NAVEGACAO.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="gt-rotulo">Redes</h2>
          <ul>
            {contatos.redes.filter((r) => !("confirmar" in r && r.confirmar)).map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noopener">
                  <Icone nome={r.id as NomeIcone} />
                  {r.nome}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gt-rodape__base">
        <span>
          © {ANO_DO_BUILD} {contatos.empresa.nome}. Todos os direitos reservados.
        </span>
        <ul>
          {RODAPE_LEGAL.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.rotulo}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function capitalizar(t: string) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
