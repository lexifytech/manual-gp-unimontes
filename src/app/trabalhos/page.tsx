import { PageShell } from "@/components/layout/PageShell";
import { TrabalhoAccessCard } from "@/components/trabalhos/TrabalhoAccessCard";
import { trabalhosAcademicos } from "@/content/trabalhosAcademicos";
import { PAGE_SOURCES } from "@/content/pageSources";
import { pageTitle } from "@/lib/metadata";

export const metadata = pageTitle("Trabalhos acadêmicos");

export default function TrabalhosPage() {
  return (
    <PageShell
      title="Trabalhos acadêmicos"
      lead="Produtos do projeto de intervenção em Gestão Pública (2026). Acesse cada material pelo link ou QR code."
      source={PAGE_SOURCES.trabalhos}
      sourceDate="2026"
    >
      <p>
        Esta página reúne em um só lugar os trabalhos desenvolvidos pela equipe do curso, sob
        orientação da Profª June Marize Castro Silva. Use os links ou escaneie o QR code quando
        disponível.
      </p>

      <div className="not-prose grid md:grid-cols-2 gap-6 my-8">
        {trabalhosAcademicos.map((trabalho) => (
          <TrabalhoAccessCard key={trabalho.id} trabalho={trabalho} />
        ))}
      </div>
    </PageShell>
  );
}