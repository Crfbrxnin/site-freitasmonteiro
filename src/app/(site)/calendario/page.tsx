import Link from "next/link";
import { getGroup, listMaterials } from "@/lib/repo";
import { getSite, signatureLine, waLink } from "@/lib/site";
import { buildMeta, breadcrumbJsonLd } from "@/lib/seo";
import { MONTHS, parseHolidays, parseMonth } from "@/lib/calendar";
import { CalendarView } from "@/components/site/calendar-view";
import { Emph } from "@/components/site/emph";
import { FinalCta } from "@/components/site/blocks";
import { LeadForm } from "@/components/site/lead-form";
import { JsonLd } from "@/components/site/json-ld";
import { Tbd } from "@/components/site/tbd";
import { pad2 } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const cal = await getGroup<Record<string, string>>("calendario");
  return buildMeta({ title: cal.seoTitle, description: cal.metaDescription, path: "/calendario" });
}

export default async function CalendarioPage() {
  const [site, cal, materials] = await Promise.all([getSite(), getGroup<Record<string, string>>("calendario"), listMaterials()]);
  const months = MONTHS.map((name, i) => ({ name, id: `mes-${pad2(i + 1)}`, items: parseMonth(cal[`m${i + 1}`]) }));
  const filled = months.some((m) => m.items.length > 0);
  // Mês atual no fuso de Brasília, destacado só quando o calendário é do ano corrente.
  const now = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const [curYear, curMonth, curDay] = now.split("-");
  const current = curYear === String(cal.year).trim() ? Number(curMonth) - 1 : -1;
  const pdf = materials.find((m) => m.kind === "calendario" && m.file && !m.externalUrl);

  return (
    <>
      <section className="theme-tinta">
        <div className="container-site pb-14 pt-14 sm:pb-20 sm:pt-20">
          <p className="label muted">Calendário contábil</p>
          <h1 className="display display-lg mt-6 max-w-4xl">
            <Emph text={cal.title} />
          </h1>
          <span className="fio mt-10 w-24" />
          <p className="lead-text mt-6 max-w-2xl">{cal.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {current >= 0 && months[current].items.length > 0 && (
              <a href="#calendario" className="btn btn-primary">
                Ver {MONTHS[current].toLowerCase()}
              </a>
            )}
            {pdf && (
              <a href="#baixar" className="btn btn-ghost">
                Baixar em PDF
              </a>
            )}
          </div>
        </div>
      </section>

      <section id="calendario" className="theme-papel section scroll-mt-20 !pt-0" aria-label="Obrigações por mês">
        <div className="container-site">
        <CalendarView
          year={Number(cal.year) || new Date().getFullYear()}
          months={months.map((m) => m.items)}
          holidays={parseHolidays(cal.holidays)}
          todayMonth={current}
          todayDay={current >= 0 ? Number(curDay) : -1}
        >
        <nav aria-label="Meses" className="sticky top-20 z-20 -mx-5 border-b hairline bg-papel/95 backdrop-blur sm:-mx-8 lg:-mx-12">
          <ul className="flex gap-1 overflow-x-auto px-5 py-3 sm:px-8 lg:px-12">
            {months.map((m, i) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  className={`label inline-flex whitespace-nowrap rounded-full px-3.5 py-2 ${i === current ? "bg-vinho text-papel" : "hover:bg-[var(--surface)]"}`}
                  aria-current={i === current ? "true" : undefined}
                >
                  {m.name.slice(0, 3)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          {!filled && (
            <p className="mt-14 max-w-xl muted">
              O calendário de {cal.year} está em preparação e será publicado aqui em breve.{" "}
              <Tbd show={site.geral.showPlaceholders}>datas do calendário (Painel › Calendário contábil)</Tbd>
            </p>
          )}
          {months.map((m, i) =>
            m.items.length === 0 ? null : (
              <section key={m.id} id={m.id} className="grid scroll-mt-40 gap-6 border-b hairline py-12 lg:grid-cols-12" aria-labelledby={`${m.id}-t`}>
                <div className="lg:col-span-4">
                  <p className="label tnum muted">
                    {pad2(i + 1)} / 12{i === current ? " · mês atual" : ""}
                  </p>
                  <h2 id={`${m.id}-t`} className="display display-md mt-3">
                    {i === current ? <em>{m.name}.</em> : `${m.name}.`}
                  </h2>
                </div>
                <ul className="lg:col-span-8">
                  {m.items.map((it, k) => (
                    <li key={k} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-t hairline py-4 first:border-t-0 sm:grid-cols-[6rem_1fr_14rem]">
                      <span className="tnum text-2xl font-medium leading-none accent">{it.day || "—"}</span>
                      <span className="font-normal">{it.title}</span>
                      {it.who && <span className="col-start-2 text-sm muted sm:col-start-3 sm:text-right">{it.who}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ),
          )}
        </div>
        </CalendarView>
          {cal.note && <p className="mt-10 max-w-3xl text-sm leading-relaxed muted">{cal.note}</p>}
        </div>
      </section>

      {pdf && (
        <section id="baixar" className="theme-tinta section scroll-mt-24" aria-labelledby="baixar-titulo">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="baixar-titulo" className="display display-md">
                Leve o calendário <em>em PDF.</em>
              </h2>
              <p className="lead-text mt-6">{pdf.short || "Informe seu contato e baixe o calendário para imprimir ou guardar."}</p>
              <Link href={`/materiais/${pdf.slug}`} className="label mt-6 inline-block link-underline">
                Ver detalhes do material
              </Link>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <LeadForm form={`material:${pdf.slug}`} variant="material" services={[]} submitLabel="Liberar download" />
            </div>
          </div>
        </section>
      )}

      <FinalCta
        title="Prefere que alguém *acompanhe os prazos* por você?"
        text="Uma primeira conversa para entender o seu caso."
        cta="Falar no WhatsApp"
        waHref={waLink(site, "Olá! Vi o calendário contábil no site e gostaria de conversar sobre a contabilidade da minha empresa.")}
        label="cta-final-calendario"
        signatureLine={signatureLine(site)}
        secondary={{ href: "/materiais", label: "Ver outros materiais" }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Calendário contábil", path: "/calendario" }])} />
    </>
  );
}
