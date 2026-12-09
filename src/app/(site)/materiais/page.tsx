import Link from "next/link";
import { ArrowRight } from "@flux-icons/react";
import { getGroup, listMaterials } from "@/lib/repo";
import { getSite, signatureLine, waLink } from "@/lib/site";
import { buildMeta, breadcrumbJsonLd } from "@/lib/seo";
import { FinalCta, PageHero } from "@/components/site/blocks";
import { MaterialCard } from "@/components/site/material-card";
import { JsonLd } from "@/components/site/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const seo = await getGroup<Record<string, string>>("seo");
  return buildMeta({ title: seo.materiaisTitle, description: seo.materiaisDescription, path: "/materiais" });
}

export default async function MateriaisPage() {
  const [site, materials, cal] = await Promise.all([getSite(), listMaterials(), getGroup<Record<string, string>>("calendario")]);
  return (
    <>
      <PageHero
        kicker="Materiais"
        title="Materiais para organizar a *sua empresa.*"
        text="E-books, calendários e modelos preparados para quem empreende. Informe seu contato e baixe."
      />
      <section className="theme-papel section !pt-14">
        <div className="container-site">
          <Link
            href="/calendario"
            className="theme-vinho group flex flex-col gap-6 rounded-2xl p-7 sm:flex-row sm:items-end sm:justify-between sm:p-10"
          >
            <div>
              <p className="label muted">Consulta livre</p>
              <p className="display display-md mt-4">
                Calendário contábil <em className="tnum">{cal.year}.</em>
              </p>
              <p className="mt-3 max-w-xl muted">As obrigações do ano, mês a mês, direto na tela.</p>
            </div>
            <span className="label inline-flex shrink-0 items-center gap-2">
              Abrir calendário <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>

          {materials.length > 0 ? (
            <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {materials.map((m) => (
                <MaterialCard key={m.id} material={m} />
              ))}
            </div>
          ) : (
            <p className="mt-16 max-w-xl muted">Os primeiros materiais estão em preparação. Enquanto isso, consulte o calendário contábil ou os artigos do blog.</p>
          )}
        </div>
      </section>
      <FinalCta
        title="Quer entender os *seus números?*"
        text="Uma primeira conversa para entender o seu caso."
        cta="Falar no WhatsApp"
        waHref={waLink(site, site.wa.home)}
        label="cta-final-materiais"
        signatureLine={signatureLine(site)}
        secondary={{ href: "/blog", label: "Ler artigos" }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Materiais", path: "/materiais" }])} />
    </>
  );
}
