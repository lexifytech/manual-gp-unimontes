import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { DataTable, Th } from "@/components/ui/DataTable";
import { AlertDisclaimer } from "@/components/ui/AlertDisclaimer";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ContactChip } from "@/components/ui/ContactChip";
import { aaccActivities } from "@/content/aacc";
import {
  apresentacaoIntervencaoTransito,
  naeOrientacoes,
  peaesNotaEdital,
  peaesRoteiro,
  plantaoPsicologico,
} from "@/content/manualMeta";
import { withBasePath } from "@/lib/basePath";
import { PAGE_SOURCES } from "@/content/pageSources";
import { pageTitle } from "@/lib/metadata";

export const metadata = pageTitle("Vida Acadêmica");

export default function VidaAcademicaPage() {
  return (
    <PageShell
      title="Vida acadêmica"
      lead="AACC, extensão (AIEX), avaliação, sistemas e situações de vínculo."
      source={PAGE_SOURCES.vidaAcademica}
      sourceDate="nov/2026"
    >
      <h2>WebGiz (WebAluno)</h2>
      <p>
        Consulte frequência, notas, matrícula, coeficiente e renovação semestral.
      </p>
      <p>
        <ExternalLink href="http://www.webgiz.unimontes.br/">webgiz.unimontes.br</ExternalLink>
      </p>

      <h2>AACC — 100 horas</h2>
      <p>Atividades acadêmico-científico-culturais comprovadas, exigência no 4º período.</p>
      <DataTable
        caption="Atividades AACC — códigos, descrições e limites"
        className="w-full text-xs md:text-sm border border-uni-border"
      >
        <thead className="bg-uni-bg">
          <tr>
            <Th scope="col" className="p-2 text-center">
              Cód.
            </Th>
            <Th scope="col">Atividade</Th>
            <Th scope="col">Limite</Th>
          </tr>
        </thead>
        <tbody>
          {aaccActivities.map((a) => (
            <tr key={a.code} className="border-t border-uni-border">
              <td className="p-2 text-center">{a.code}</td>
              <th scope="row" className="p-2 text-left font-normal">
                {a.activity}
              </th>
              <td className="p-2">{a.limit}</td>
            </tr>
          ))}
        </tbody>
      </DataTable>
      <p className="text-sm text-uni-muted mt-2">
        Descrições incompletas nesta página devem ser conferidas no PPC integral.
      </p>

      <h2>AIEX — 195 horas</h2>
      <p>
        Atividades de extensão distribuídas nos quatro semestres, incluindo horas nas disciplinas
        Projeto de Intervenção I e II. Detalhamento completo no PPC.
      </p>

      <h3>Apresentação de intervenção — educação para o trânsito</h3>
      <p>
        Slides do projeto <strong>{apresentacaoIntervencaoTransito.titulo}</strong>:{" "}
        {apresentacaoIntervencaoTransito.subtitulo}. Organização:{" "}
        {apresentacaoIntervencaoTransito.organizacao}. Equipe:{" "}
        {apresentacaoIntervencaoTransito.equipe.join(", ")}. Orientação:{" "}
        {apresentacaoIntervencaoTransito.orientadora}.
      </p>
      <p>
        <a
          href={withBasePath(apresentacaoIntervencaoTransito.pdfPublicPath)}
          className="text-uni-link font-semibold underline"
        >
          Abrir apresentação em PDF
        </a>
        {" · "}
        <ExternalLink href={apresentacaoIntervencaoTransito.pdfProductionUrl}>
          Link para leitura pelo celular (site publicado)
        </ExternalLink>
      </p>
      <figure className="not-prose my-6 inline-block rounded-xl border border-uni-border bg-white p-4">
        <Image
          src={withBasePath(apresentacaoIntervencaoTransito.qrImagePath)}
          alt={`QR code que abre a apresentação em PDF: ${apresentacaoIntervencaoTransito.titulo}`}
          width={212}
          height={212}
          className="w-[min(280px,100%)] h-auto mx-auto"
        />
        <figcaption className="text-sm text-uni-muted mt-3 max-w-xs text-center">
          Escaneie para abrir o PDF no telefone ({apresentacaoIntervencaoTransito.pdfProductionUrl}).
        </figcaption>
      </figure>

      <h2>Avaliação (Arts. 98–101, Normas de Graduação)</h2>
      <ul>
        <li>≥ 70 pontos: aprovação</li>
        <li>50 a 69: prova final</li>
        <li>&lt; 50: reprovação (dependência)</li>
      </ul>
      <p>
        Nota final com prova: <strong>NF = (TPSL × 1 + TPPF × 2) ÷ 3</strong> — aprovação com NF ≥
        70.
      </p>

      <h2>Trancamento, desistência e aproveitamento</h2>
      <AlertDisclaimer
        link={{
          href: "https://unimontes.br/wp-content/uploads/2018/12/Normas_Para_Regulamentao_do_Ensino__04-12-2018.pdf",
          label: "Normas de Graduação (PDF)",
        }}
      >
        Utilize as Normas de Graduação e a orientação da Secretaria Geral para trancamento,
        desistência e aproveitamento.
      </AlertDisclaimer>

      <h2>PEAES — Assistência estudantil</h2>
      <p>
        O PEAES é divulgado pela Unimontes como política de permanência para estudantes que atendam
        aos critérios socioeconômicos e acadêmicos definidos em edital. Modalidades, valores,
        documentos e prazos variam entre editais. Não utilize valores de editais antigos como
        permanentes.
      </p>
      <p>{peaesNotaEdital}</p>
      <ol>
        {peaesRoteiro.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2 not-prose">
        <ContactChip type="email" value="peaes@unimontes.br" />
      </div>

      <h2>NAE — Apoio, saúde e acessibilidade</h2>
      <ul>
        {naeOrientacoes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Plantão Psicológico da Unimontes</h3>
      <p>
        Para receber apoio psicológico institucional, procure o <strong>Plantão Psicológico</strong>.
        O atendimento funciona no <strong>{plantaoPsicologico.local}</strong>.
        {plantaoPsicologico.semAgendamento
          ? " Não é necessário agendar para ir ao plantão."
          : ""}
      </p>
      <DataTable
        caption="Horários de funcionamento do Plantão Psicológico"
        className="w-full text-xs md:text-sm border border-uni-border not-prose"
      >
        <thead className="bg-uni-bg">
          <tr>
            <Th scope="col" className="p-2 text-left">
              Dia
            </Th>
            <Th scope="col" className="p-2 text-left">
              Horários
            </Th>
          </tr>
        </thead>
        <tbody>
          {plantaoPsicologico.horarios.map((row) => (
            <tr key={row.dia} className="border-t border-uni-border">
              <th scope="row" className="p-2 text-left font-normal">
                {row.dia}
              </th>
              <td className="p-2">{row.faixas.join(" | ")}</td>
            </tr>
          ))}
        </tbody>
      </DataTable>
      <figure className="not-prose my-6 rounded-xl overflow-hidden border border-uni-border bg-white p-2">
        <Image
          src={withBasePath("/plantao-psicologico-unimontes.jpg")}
          alt="QR code e informativo do Plantão Psicológico da Unimontes: local no primeiro andar do Prédio 1 (CCSA), horários de segunda a sexta e observação de que não é necessário agendar"
          width={1024}
          height={576}
          className="w-full h-auto"
        />
        <figcaption className="text-sm text-uni-muted p-2 border-t border-uni-border">
          Informativo com QR code — os horários acima repetem o texto da arte para leitores de tela e
          busca no manual. Confirme no plantão se houver mudança de agenda.
        </figcaption>
      </figure>
    </PageShell>
  );
}