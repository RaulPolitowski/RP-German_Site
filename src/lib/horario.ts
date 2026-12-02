/**
 * Horário dos setores (contatos.json), no fuso de Brasília. Usado para dizer,
 * fora do horário, QUANDO a pessoa será respondida (regra do plano).
 * Feriados não entram (não há tabela oficial); o texto diz "a partir de".
 */
type Horario = {
  diasDaSemana: number[];
  abre: string | null;
  fecha: string | null;
};

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

function agoraEmBrasilia(agora: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(agora);
  const pega = (t: string) => partes.find((p) => p.type === t)?.value ?? "0";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(pega("weekday"));
  return { dia, minutos: Number(pega("hour")) * 60 + Number(pega("minute")) };
}

function emMinutos(hhmm: string | null, padrao: number): number {
  if (!hhmm) return padrao;
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export type SituacaoDoSetor = { aberto: boolean; texto: string };

export function situacaoDoSetor(h: Horario, agora: Date = new Date()): SituacaoDoSetor {
  const { dia, minutos } = agoraEmBrasilia(agora);
  const abre = emMinutos(h.abre, 0);
  const fecha = emMinutos(h.fecha, 24 * 60);
  const atendeHoje = h.diasDaSemana.includes(dia);
  if (atendeHoje && minutos >= abre && minutos < fecha) {
    return { aberto: true, texto: "Estamos atendendo agora." };
  }
  // próximo dia/horário de atendimento
  for (let i = 0; i < 8; i++) {
    const d = (dia + i) % 7;
    if (!h.diasDaSemana.includes(d)) continue;
    if (i === 0 && minutos >= abre) continue;
    const [hh, mm] = (h.abre ?? "00:00").split(":");
    const hora = h.abre ? `${Number(hh)}h${mm === "00" ? "" : mm}` : "o início do expediente";
    const quando = i === 0 ? "hoje" : i === 1 ? "amanhã" : DIAS[d] === "sábado" || DIAS[d] === "domingo" ? `no ${DIAS[d]}` : `na ${DIAS[d]}`;
    return { aberto: false, texto: `Fora do horário agora: respondemos ${quando}, a partir das ${hora}.` };
  }
  return { aberto: false, texto: "Fora do horário agora: respondemos no próximo dia útil." };
}
