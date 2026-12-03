/**
 * PRIVACIDADE (/privacidade) — política em linguagem simples (LGPD, Lei
 * 13.709/2018, e Marco Civil da Internet, Lei 12.965/2014). Publicada a partir
 * do rascunho C:\temp\site-2027\conteudo\privacidade.md ("revisar com jurídico"),
 * com o padrão seguro onde havia [CONFIRMAR]: sem razão social, CNPJ e CEP até
 * o Raul informar; o canal para os dados é o WhatsApp do administrativo
 * (contatos.json, confirmado em 02/12/2026); prazos sem número inventado.
 * Fiel ao que o site faz hoje: sem cookie de propaganda ou rastreio, YouTube
 * só no clique, a campanha (utm) guardada só na sessão do navegador para ir
 * junto na mensagem do WhatsApp, currículo pelo WhatsApp. Texto legal NUNCA anima.
 */
import "./privacidade.css";
import { CabecaDePagina } from "@/components/blocos/CabecaDePagina";
import { Icone } from "@/components/marca/Icone";
import { Secao } from "@/components/marca/Secao";
import { contatos, rota, setor } from "@/lib/dados";
import { metadadosDaRota } from "@/lib/seo";
import { URL_SITE } from "@/lib/site";

const CAMINHO = "/privacidade";
export const metadata = metadadosDaRota(CAMINHO);

/** Data desta versão do texto. Mudou a política? Mude a data. */
const ATUALIZADA_EM = { iso: "2026-12-02", texto: "2 de dezembro de 2026" };

const INDICE = [
  ["quem-somos", "Quem somos"],
  ["dados", "Que dados o site recebe"],
  ["para-que", "Para que usamos"],
  ["base-legal", "Por que podemos usar"],
  ["compartilhamento", "Com quem compartilhamos"],
  ["prazos", "Por quanto tempo guardamos"],
  ["videos-whatsapp-cookies", "Vídeos, WhatsApp e cookies"],
  ["direitos", "Seus direitos"],
  ["seguranca", "Segurança"],
  ["mudancas", "Mudanças nesta política"],
  ["fale-com-a-gente", "Fale com a gente"],
] as const;

export default function Privacidade() {
  const r = rota(CAMINHO);
  const e = contatos.empresa.endereco;
  const adm = setor("financeiro");
  const zapAdm = "whatsapp" in adm && adm.whatsapp && !adm.whatsapp.confirmar ? adm.whatsapp : null;
  const dominio = URL_SITE.replace(/^https?:\/\//, "");
  const canal = zapAdm ? (
    <>
      pelo WhatsApp do nosso administrativo, <strong>{zapAdm.exibicao}</strong>
    </>
  ) : (
    <>
      pela página de <a href="/contato">Contato</a>
    </>
  );

  return (
    <>
      <CabecaDePagina
        trilha={[{ nome: r.nome, caminho: CAMINHO }]}
        rotulo="LGPD // linguagem simples"
        titulo="Política de privacidade"
        linhaFina="Que dados o site recebe, para que servem, com quem são compartilhados e quais são os seus direitos."
      />

      <Secao nome="politica" tema="claro" fundo="base" rotuladaPor="t-politica">
        <h2 id="t-politica" className="sr-only">
          Texto da política
        </h2>
        <div className="gt-legal">
          <nav className="gt-legal__indice" aria-labelledby="t-indice">
            <h2 id="t-indice" className="gt-rotulo">
              Nesta página
            </h2>
            <ol>
              {INDICE.map(([id, nome]) => (
                <li key={id}>
                  <a href={`#${id}`}>{nome}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="gt-legal__texto">
            <p className="gt-legal__data">
              <Icone nome="relogio" />
              <span>
                Última atualização: <time dateTime={ATUALIZADA_EM.iso}>{ATUALIZADA_EM.texto}</time>
              </span>
            </p>

            <section aria-labelledby="quem-somos">
              <h2 id="quem-somos">1. Quem somos</h2>
              <p>
                A German Tech ({contatos.empresa.razaoSocial.valor}, CNPJ {contatos.empresa.cnpj.valor}), com sede na {e.logradouro}, {e.bairro},{" "}
                {e.cidade} ({e.uf}), é a responsável pelos dados tratados neste site (a
                &ldquo;controladora&rdquo;, no termo da lei).
              </p>
              <p>Para falar sobre os seus dados, chame a gente {canal}.</p>
              <p>
                Esta política vale para o site {dominio}. O uso do sistema German Tech pelos clientes segue o contrato de cada cliente.
              </p>
            </section>

            <section aria-labelledby="dados">
              <h2 id="dados">2. Que dados o site recebe</h2>
              <h3>Quando você pede uma demonstração</h3>
              <p>
                O pedido é feito pelo WhatsApp: o site monta a mensagem com o que você escolheu (por exemplo, o seu nome, o tipo de negócio e a cidade) e
                abre a conversa com o nosso comercial. Os dados só chegam até nós se você enviar a mensagem.
              </p>
              <h3>Quando você toca num botão de WhatsApp</h3>
              <p>
                A mensagem já vai escrita com a página do site de onde você veio e, se houver, a campanha (por exemplo, um anúncio ou o Instagram). Você
                vê a mensagem antes de enviar.
              </p>
              <h3>Quando você usa o &ldquo;Monte o seu pacote&rdquo;</h3>
              <p>
                As respostas ficam só no seu navegador. Elas só chegam até nós se você tocar em &ldquo;Quero a proposta do meu pacote&rdquo; e enviar a
                mensagem no WhatsApp.
              </p>
              <h3>Quando você manda um currículo</h3>
              <p>O que você escrever na conversa do WhatsApp com o nosso administrativo e o arquivo do currículo.</p>
              <h3>Automaticamente, ao visitar o site</h3>
              <p>
                Registros de acesso do servidor: endereço IP, data e hora, página pedida e o tipo de navegador. A lei obriga a guardar esses registros (veja
                o item 6).
              </p>
              <p>Não pedimos CPF, endereço ou dados de pagamento no site.</p>
            </section>

            <section aria-labelledby="para-que">
              <h2 id="para-que">3. Para que usamos</h2>
              <ul>
                <li>Responder o seu pedido e marcar a demonstração.</li>
                <li>Montar a proposta do pacote para o seu tipo de negócio.</li>
                <li>Saber de qual página e de qual campanha veio cada pedido, em números somados.</li>
                <li>Avaliar candidatos a vagas.</li>
                <li>Manter o site seguro e cumprir a lei.</li>
              </ul>
              <p>Não usamos os seus dados para mandar propaganda em massa e não vendemos os seus dados.</p>
            </section>

            <section aria-labelledby="base-legal">
              <h2 id="base-legal">4. Por que podemos usar (base legal)</h2>
              <table className="gt-legal__tabela">
                <thead>
                  <tr>
                    <th scope="col">Uso</th>
                    <th scope="col">Base na LGPD (art. 7º)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Responder o pedido de demonstração e mandar a proposta</td>
                    <td>Procedimentos antes de um contrato, a seu pedido (inciso V)</td>
                  </tr>
                  <tr>
                    <td>Saber de qual página e campanha veio o pedido</td>
                    <td>Legítimo interesse (inciso IX), em números somados</td>
                  </tr>
                  <tr>
                    <td>Registros de acesso do servidor</td>
                    <td>Cumprimento de obrigação legal (inciso II), pelo Marco Civil da Internet</td>
                  </tr>
                  <tr>
                    <td>Processo seletivo</td>
                    <td>Procedimentos antes de um contrato, a seu pedido (inciso V)</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section aria-labelledby="compartilhamento">
              <h2 id="compartilhamento">5. Com quem compartilhamos</h2>
              <ul>
                <li>
                  <strong>Empresas que nos ajudam a manter o site no ar</strong> (hospedagem), só para isso.
                </li>
                <li>
                  <strong>WhatsApp (Meta):</strong> quando você escolhe conversar pelo WhatsApp, a conversa segue também a política de privacidade do
                  WhatsApp.
                </li>
                <li>
                  <strong>YouTube (Google):</strong> só se você tocar para ver um vídeo (veja o item 7).
                </li>
                <li>
                  <strong>Autoridades</strong>, quando a lei ou um juiz mandar.
                </li>
              </ul>
              <p>Não vendemos, não alugamos e não passamos os seus dados para outras empresas fazerem propaganda.</p>
            </section>

            <section aria-labelledby="prazos">
              <h2 id="prazos">6. Por quanto tempo guardamos</h2>
              <table className="gt-legal__tabela">
                <thead>
                  <tr>
                    <th scope="col">Dado</th>
                    <th scope="col">Prazo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Pedidos e conversas de quem não virou cliente</td>
                    <td>Só pelo tempo necessário para responder e acompanhar o pedido; depois são apagados</td>
                  </tr>
                  <tr>
                    <td>Registros de acesso do servidor</td>
                    <td>6 meses, como pede o Marco Civil da Internet (art. 15)</td>
                  </tr>
                  <tr>
                    <td>Currículos</td>
                    <td>Enquanto forem úteis para as nossas vagas, ou até você pedir para apagar</td>
                  </tr>
                  <tr>
                    <td>Origem dos pedidos (página e campanha)</td>
                    <td>Só números somados, sem dado pessoal</td>
                  </tr>
                </tbody>
              </table>
              <p>Quem vira cliente passa a ter os dados tratados pelo contrato.</p>
            </section>

            <section aria-labelledby="videos-whatsapp-cookies">
              <h2 id="videos-whatsapp-cookies">7. Vídeos, WhatsApp e cookies</h2>
              <ul>
                <li>
                  <strong>Vídeos:</strong> o site mostra só a capa. O vídeo do YouTube, no modo de privacidade reforçada (youtube-nocookie), só carrega
                  quando você toca no play. A partir daí, vale também a política do Google.
                </li>
                <li>
                  <strong>WhatsApp:</strong> os botões abrem o WhatsApp com uma mensagem pronta. Nada é enviado sem você tocar em enviar.
                </li>
                <li>
                  <strong>Cookies:</strong> o site não usa cookies de propaganda nem de rastreamento, e não usa ferramenta que siga você de um site para
                  outro. Por isso não mostramos aviso de cookies. Quando você chega por uma campanha (um anúncio, por exemplo), o seu próprio navegador
                  guarda, só durante a visita, o nome dessa campanha, para ela ir junto na mensagem do WhatsApp. Isso some quando você fecha o navegador.
                </li>
              </ul>
            </section>

            <section aria-labelledby="direitos">
              <h2 id="direitos">8. Seus direitos</h2>
              <p>Pela LGPD (art. 18), você pode pedir, a qualquer momento:</p>
              <ul>
                <li>confirmação de que temos dados seus e acesso a eles;</li>
                <li>correção de dados errados;</li>
                <li>que a gente apague os dados, quando a lei permitir;</li>
                <li>saber com quem compartilhamos;</li>
                <li>levar os dados para outra empresa (portabilidade);</li>
                <li>se opor a um uso ou retirar um consentimento.</li>
              </ul>
              <p>
                Como pedir: chame a gente {canal}. Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar na Autoridade Nacional de
                Proteção de Dados (ANPD).
              </p>
            </section>

            <section aria-labelledby="seguranca">
              <h2 id="seguranca">9. Segurança</h2>
              <p>O site usa conexão segura (https). Só as pessoas da equipe que precisam veem os pedidos e as conversas.</p>
            </section>

            <section aria-labelledby="mudancas">
              <h2 id="mudancas">10. Mudanças nesta política</h2>
              <p>Se a política mudar, a data de atualização muda junto. Mudança importante aparece em destaque nesta página.</p>
              <p>
                Última atualização: <time dateTime={ATUALIZADA_EM.iso}>{ATUALIZADA_EM.texto}</time>.
              </p>
            </section>

            <section aria-labelledby="fale-com-a-gente">
              <h2 id="fale-com-a-gente">11. Fale com a gente</h2>
              <p>Dúvidas sobre os seus dados: chame a gente {canal}.</p>
              <p>
                Outros assuntos: veja a página de <a href="/contato">Contato</a>.
              </p>
            </section>
          </div>
        </div>
      </Secao>
    </>
  );
}
