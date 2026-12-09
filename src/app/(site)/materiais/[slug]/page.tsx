import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/repo";
import { getSite } from "@/lib/site";
import { buildMeta, breadcrumbJsonLd } from "@/lib/seo";
import { KIND_LABEL } from "@/lib/calendar";
import { Breadcrumbs } from "@/components/site/blocks";
import { MaterialCover } from "@/components/site/material-card";
import { Markdown } from "@/components/site/markdown";
import { LeadForm } from "@/components/site/lead-form";
import { JsonLd } from "@/components/site/json-ld";
import { Tbd } from "@/components/site/tbd";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = await getMaterial(slug);
  if (!m) return {};
  return buildMeta({
    title: m.seoTitle || `${m.title} | Bruno Freitas Contabilidade`,
    description: m.metaDescription || m.short,
    path: `/materiais/${m.slug}`,
    image: m.coverImage || undefined,
  });
}

export default async function MaterialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [site, m] = await Promise.all([getSite(), getMaterial(slug)]);
  if (!m) notFound();
  const paid = Boolean(m.externalUrl);
  const kind = KIND_LABEL[m.kind] || "Material";

  return (
    <>
      <section className="theme-tinta">
        <div className="container-site pb-16 pt-10 sm:pb-24">
          <Breadcrumbs items={[{ name: "Início", href: "/" }, { name: "Materiais", href: "/materiais" }, { name: kind }]} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <MaterialCover material={m} className="mx-auto max-w-xs border hairline lg:max-w-none" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="label accent">
                {kind} · {paid ? m.priceLabel || "Pago" : "Gratuito"}
              </p>
              <h1 className="display display-lg mt-5">{m.title}</h1>
              {m.short && (
                <>
                  <span className="fio mt-8 w-20" />
                  <p className="lead-text mt-6 max-w-2xl">{m.short}</p>
                </>
              )}
              {m.description && (
                <div className="mt-10 max-w-2xl">
                  <Markdown>{m.description}</Markdown>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="theme-papel section" aria-labelledby="baixar">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="baixar" className="display display-md">
              {paid ? (
                <>
                  Adquirir o <em>material.</em>
                </>
              ) : (
                <>
                  Baixar o <em>material.</em>
                </>
              )}
            </h2>
            <p className="lead-text mt-6">
              {paid
                ? "A compra é feita em ambiente seguro, na plataforma de pagamento."
                : "Informe seu contato para liberar o download. Usamos esses dados apenas para falar com você sobre este material e os serviços do escritório."}
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {paid ? (
              <a href={m.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Comprar{m.priceLabel ? ` · ${m.priceLabel}` : ""}
              </a>
            ) : m.file ? (
              <LeadForm form={`material:${m.slug}`} variant="material" services={[]} submitLabel="Liberar download" />
            ) : (
              <p className="muted">
                O material completo estará disponível para download em breve. <Tbd show={site.geral.showPlaceholders}>arquivo PDF do material</Tbd>
              </p>
            )}
          </div>
        </div>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Materiais", path: "/materiais" },
          { name: m.title, path: `/materiais/${m.slug}` },
        ])}
      />
    </>
  );
}
