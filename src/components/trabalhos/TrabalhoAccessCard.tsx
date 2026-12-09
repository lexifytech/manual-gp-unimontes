import Image from "next/image";
import Link from "next/link";
import type { TrabalhoAcademico } from "@/content/trabalhosAcademicos";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { withBasePath } from "@/lib/basePath";

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function TrabalhoAccessCard({ trabalho }: { trabalho: TrabalhoAcademico }) {
  return (
    <article className="not-prose rounded-xl border border-uni-border bg-white shadow-sm overflow-hidden flex flex-col h-full">
      <div className="bg-uni-blue px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-white font-semibold text-lg leading-snug">{trabalho.nome}</h2>
        <span className="text-xs bg-white/20 text-white rounded px-2 py-0.5 shrink-0">
          {trabalho.tipo}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-4 flex-1 text-sm">
        <p className="text-uni-muted leading-relaxed">{trabalho.resumo}</p>
        {trabalho.equipe && trabalho.equipe.length > 0 && (
          <p>
            <strong className="text-uni-blue-dark">Equipe:</strong> {trabalho.equipe.join(", ")}
          </p>
        )}
        <p className="text-uni-muted text-xs">
          Orientação: {trabalho.orientadora}
        </p>

        <div className="mt-auto space-y-2 pt-2 border-t border-uni-border">
          {isExternal(trabalho.href) ? (
            <p>
              <ExternalLink href={trabalho.href}>{trabalho.linkLabel}</ExternalLink>
            </p>
          ) : (
            <p>
              <Link
                href={trabalho.href}
                className="text-uni-link underline font-medium hover:text-uni-blue"
              >
                {trabalho.linkLabel}
              </Link>
            </p>
          )}
          {trabalho.pdfPublicPath && (
            <p>
              <a
                href={withBasePath(trabalho.pdfPublicPath)}
                className="text-uni-link underline font-medium hover:text-uni-blue"
                target="_blank"
                rel="noopener noreferrer"
              >
                {trabalho.pdfLinkLabel ?? "Abrir PDF"}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </p>
          )}
        </div>

        {trabalho.qrImagePath && (
          <figure className="rounded-lg border border-uni-border bg-uni-bg p-3 text-center">
            <Image
              src={withBasePath(trabalho.qrImagePath)}
              alt={`QR code de acesso: ${trabalho.nome}`}
              width={200}
              height={200}
              className="w-[min(200px,100%)] h-auto mx-auto"
            />
            {trabalho.qrCaption && (
              <figcaption className="text-xs text-uni-muted mt-2 max-w-xs mx-auto">
                {trabalho.qrCaption}
                {trabalho.shareUrl && (
                  <>
                    {" "}
                    <span className="break-all">({trabalho.shareUrl})</span>
                  </>
                )}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </article>
  );
}