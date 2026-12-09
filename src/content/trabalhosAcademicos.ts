import { apresentacaoIntervencaoTransito } from "@/content/manualMeta";

/** URL pública do manual (GitHub Pages). */
export const manualPublicadoUrl =
  "https://lexifytech.github.io/manual-gp-unimontes/";

export type TrabalhoAcademico = {
  id: string;
  nome: string;
  tipo: string;
  resumo: string;
  orientadora: string;
  equipe?: readonly string[];
  /** Link principal de acesso (absoluto ou path interno). */
  href: string;
  linkLabel: string;
  /** PDF hospedado no site (path em public). */
  pdfPublicPath?: string;
  pdfLinkLabel?: string;
  /** Imagem de QR em public. */
  qrImagePath?: string;
  qrCaption?: string;
  /** URL absoluta exibida no texto do QR / compartilhamento. */
  shareUrl?: string;
};

export const trabalhosAcademicos: TrabalhoAcademico[] = [
  {
    id: "manual-orientacao",
    nome: "Manual acadêmico de Gestão Pública",
    tipo: "Produto digital",
    resumo:
      "Site de orientação para ingressantes e discentes: curso, campus, oportunidades, contatos e serviços institucionais.",
    orientadora: "Profª June Marize Castro Silva",
    href: manualPublicadoUrl,
    linkLabel: "Abrir o manual (site publicado)",
    shareUrl: manualPublicadoUrl,
  },
  {
    id: "pesquisa-diagnostico",
    nome: "Pesquisa diagnóstica com acadêmicos",
    tipo: "Pesquisa",
    resumo:
      "Levantamento com 27 respondentes (2026): dificuldades de acesso à informação e motivação do projeto de intervenção.",
    orientadora: "Profª June Marize Castro Silva",
    href: "/diagnostico/",
    linkLabel: "Ver diagnóstico e gráficos",
  },
  {
    id: "apresentacao-transito",
    nome: apresentacaoIntervencaoTransito.titulo,
    tipo: "Apresentação (AIEX)",
    resumo: `${apresentacaoIntervencaoTransito.subtitulo}. ${apresentacaoIntervencaoTransito.organizacao}.`,
    orientadora: apresentacaoIntervencaoTransito.orientadora,
    equipe: apresentacaoIntervencaoTransito.equipe,
    href: apresentacaoIntervencaoTransito.pdfProductionUrl,
    linkLabel: "Abrir apresentação (link para celular)",
    pdfPublicPath: apresentacaoIntervencaoTransito.pdfPublicPath,
    pdfLinkLabel: "Baixar ou abrir PDF no site",
    qrImagePath: apresentacaoIntervencaoTransito.qrImagePath,
    shareUrl: apresentacaoIntervencaoTransito.pdfProductionUrl,
    qrCaption: "Escaneie para abrir a apresentação em PDF no telefone.",
  },
];