"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "@flux-icons/react";
import { CATEGORIES, MONTHS, type CalendarItem, type CategoryKey, type Holiday } from "@/lib/calendar";
import { cx } from "@/lib/utils";

const TAG_STYLE: Record<CategoryKey, string> = {
  reforma: "bg-vinho text-papel",
  mei: "bg-tinta text-papel",
  simples: "border border-tinta text-tinta",
  folha: "bg-rose-claro text-tinta",
  empresas: "border border-vinho text-vinho",
  pf: "bg-rose text-tinta",
  outros: "border border-dashed border-tinta/50 text-tinta",
};
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c])) as Record<CategoryKey, (typeof CATEGORIES)[number]>;
const WEEK = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const WEEK_FULL = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

function Tag({ k, short = false, className }: { k: CategoryKey; short?: boolean; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded px-1.5 py-0.5 text-[0.62rem] font-medium uppercase leading-none tracking-[0.08em]", TAG_STYLE[k], className)}>
      {short ? (
        <>
          <span className="sm:hidden">{CAT[k].short}</span>
          <span className="hidden sm:inline">{CAT[k].label}</span>
        </>
      ) : (
        CAT[k].label
      )}
    </span>
  );
}

export function CalendarView({
  year,
  months,
  holidays,
  todayMonth,
  todayDay,
  children,
}: {
  year: number;
  months: CalendarItem[][];
  holidays: Holiday[];
  /** Mês e dia de hoje (fuso de Brasília) quando o calendário é do ano corrente; -1 caso contrário. */
  todayMonth: number;
  todayDay: number;
  children: ReactNode;
}) {
  const [view, setView] = useState<"cal" | "list">("cal");
  const [month, setMonth] = useState(todayMonth >= 0 ? todayMonth : 0);
  const [filter, setFilter] = useState<CategoryKey | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const used = useMemo(() => CATEGORIES.filter((c) => months.some((m) => m.some((it) => it.tags.includes(c.key)))), [months]);

  // Obrigações do mês agrupadas por dia (linhas sem dia numérico ficam em "sem data fixa").
  const { byDay, loose } = useMemo(() => {
    const map = new Map<number, CalendarItem[]>();
    const rest: CalendarItem[] = [];
    for (const it of months[month] || []) {
      if (filter && !it.tags.includes(filter)) continue;
      const d = Number.parseInt(it.day, 10);
      if (Number.isFinite(d) && d >= 1 && d <= 31) map.set(d, [...(map.get(d) || []), it]);
      else rest.push(it);
    }
    return { byDay: map, loose: rest };
  }, [months, month, filter]);

  const firstWithItems = [...byDay.keys()].sort((a, b) => a - b)[0];
  const defaultDay = month === todayMonth && todayDay > 0 ? todayDay : firstWithItems ?? 1;
  const [picked, setPicked] = useState<{ month: number; day: number } | null>(null);
  const selected = picked && picked.month === month ? picked.day : defaultDay;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = new Date(year, month, 1).getDay();
  const holidayOf = (d: number) => holidays.find((h) => h.month === month && h.day === d);
  const selItems = byDay.get(selected) || [];
  const selHoliday = holidayOf(selected);
  const selWeekday = WEEK_FULL[new Date(year, month, selected).getDay()];

  const pick = (d: number) => {
    setPicked({ month, day: d });
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  };
  const go = (m: number) => {
    setMonth((m + 12) % 12);
    setPicked(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-5 border-b hairline py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por categoria">
          <button
            type="button"
            onClick={() => setFilter(null)}
            aria-pressed={filter === null}
            className={cx("label rounded-full border px-3 py-2", filter === null ? "border-tinta bg-tinta text-papel" : "hairline hover:border-current")}
          >
            Todas
          </button>
          {used.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setFilter(filter === c.key ? null : c.key)}
              aria-pressed={filter === c.key}
              className={cx("rounded-full border p-1.5 transition-colors", filter === c.key ? "border-tinta bg-[var(--surface)]" : "border-transparent hover:border-[var(--line)]")}
            >
              <Tag k={c.key} className="!px-2 !py-1.5 !text-[0.68rem]" />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 rounded-full border hairline p-0.5 text-sm" role="group" aria-label="Modo de exibição">
          {(["cal", "list"] as const).map((v) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={cx("label rounded-full px-4 py-2", view === v && "bg-tinta text-papel")}>
              {v === "cal" ? "Calendário" : "Lista"}
            </button>
          ))}
        </div>
      </div>

      {view === "cal" && (
        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="display display-md" aria-live="polite">
                {MONTHS[month]} <em className="tnum">{year}.</em>
              </h2>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(month - 1)} aria-label="Mês anterior" className="flex size-11 items-center justify-center rounded-full border hairline hover:border-current">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => go(month + 1)} aria-label="Próximo mês" className="flex size-11 items-center justify-center rounded-full border hairline hover:border-current">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
            <ul className="-mx-1 mt-5 flex gap-1 overflow-x-auto px-1 pb-1" aria-label="Meses">
              {MONTHS.map((m, i) => (
                <li key={m}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-pressed={i === month}
                    className={cx("label whitespace-nowrap rounded-full px-3 py-2", i === month ? "bg-vinho text-papel" : "hover:bg-[var(--surface)]")}
                  >
                    {m.slice(0, 3)}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-7 text-center">
              {WEEK.map((w) => (
                <span key={w} className="label pb-2 text-[0.62rem] muted">
                  {w}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 border-l border-t hairline">
              {Array.from({ length: offset }, (_, i) => (
                <div key={`e${i}`} className="border-b border-r hairline bg-[var(--line)]/20" />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
                const items = byDay.get(d) || [];
                const tags = CATEGORIES.map((c) => c.key).filter((k) => items.some((it) => it.tags.includes(k)));
                const hol = holidayOf(d);
                const isToday = month === todayMonth && d === todayDay;
                const isSel = d === selected;
                const weekend = [0, 6].includes(new Date(year, month, d).getDay());
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => pick(d)}
                    aria-pressed={isSel}
                    aria-label={`${d} de ${MONTHS[month].toLowerCase()}: ${items.length ? `${items.length} ${items.length === 1 ? "obrigação" : "obrigações"}` : "sem obrigações"}${hol ? `, ${hol.name}` : ""}`}
                    className={cx(
                      "relative flex min-h-[4.75rem] min-w-0 flex-col items-start gap-1 border-b border-r hairline p-1.5 text-left transition-colors sm:min-h-28 sm:p-2",
                      weekend && "bg-[var(--line)]/20",
                      items.length ? "hover:bg-[var(--surface)]" : "cursor-default",
                      isSel && "z-10 bg-[var(--surface)] outline outline-2 -outline-offset-2 outline-vinho",
                    )}
                  >
                    <span className={cx("tnum flex size-6 items-center justify-center rounded-full text-sm leading-none", isToday && "bg-tinta font-medium text-papel", hol && !isToday && "font-medium text-vinho", !items.length && !isToday && !hol && "muted")}>
                      {d}
                    </span>
                    {hol && <span className="hidden w-full truncate text-[0.62rem] leading-tight text-vinho sm:block">{hol.name}</span>}
                    {hol && <span aria-hidden className="absolute right-1.5 top-2 size-1.5 rounded-full bg-vinho sm:hidden" />}
                    <span className="flex flex-wrap gap-1">
                      {tags.map((k) => (
                        <Tag key={k} k={k} short className="!px-1 sm:!px-1.5" />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
            {loose.length > 0 && (
              <div className="mt-6">
                <p className="label muted">Sem data fixa neste mês</p>
                <ul className="mt-2">
                  {loose.map((it, k) => (
                    <li key={k} className="flex flex-wrap items-baseline gap-2 border-b hairline py-3">
                      {it.tags.map((t) => (
                        <Tag key={t} k={t} />
                      ))}
                      <span>{it.title}</span>
                      {it.day && <span className="text-sm muted">({it.day})</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside ref={detailRef} className="min-w-0 scroll-mt-28 lg:col-span-4" aria-live="polite">
            <div className="theme-tinta rounded-2xl p-6 sm:p-7 lg:sticky lg:top-28">
              <p className="label muted">{selWeekday}</p>
              <p className="display mt-2 text-5xl leading-none">
                <span className="tnum">{selected}</span> <em>de {MONTHS[month].toLowerCase()}</em>
              </p>
              {selHoliday && <p className="mt-3 text-sm accent">Feriado: {selHoliday.name}</p>}
              {selItems.length > 0 ? (
                <ul className="mt-6">
                  {selItems.map((it, k) => (
                    <li key={k} className="border-t hairline py-4">
                      <span className="flex flex-wrap gap-1.5">
                        {it.tags.map((t) => (
                          <Tag key={t} k={t} className={t === "mei" || t === "simples" || t === "outros" ? "!border-papel/70 !bg-transparent !text-papel border" : t === "empresas" ? "!border-rose !text-rose" : ""} />
                        ))}
                      </span>
                      <p className="mt-2 text-lg font-normal leading-snug">{it.title}</p>
                      {it.who && <p className="mt-1 text-sm muted">{it.who}</p>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 border-t hairline pt-4 muted">
                  {filter ? "Nenhuma obrigação desta categoria nesta data." : "Nenhuma obrigação nesta data."} Toque em um dia com etiqueta para ver os detalhes.
                </p>
              )}
            </div>
          </aside>
        </div>
      )}

      <div hidden={view !== "list"}>{children}</div>
    </div>
  );
}
