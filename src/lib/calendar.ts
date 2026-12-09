export const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

/** Categorias do calendário: aparecem como etiquetas nos dias e servem de filtro. */
export const CATEGORIES = [
  { key: "reforma", label: "Reforma", short: "REF" },
  { key: "mei", label: "MEI", short: "MEI" },
  { key: "simples", label: "Simples", short: "SIM" },
  { key: "folha", label: "Folha", short: "FOL" },
  { key: "empresas", label: "Empresas", short: "EMP" },
  { key: "pf", label: "Pessoa física", short: "PF" },
  { key: "outros", label: "Outros", short: "OUT" },
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]["key"];
export type CalendarItem = { day: string; title: string; who: string; tags: CategoryKey[] };

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** Sem categoria informada na linha, deduz pelas palavras da obrigação e de quem deve cumprir. */
function inferTags(title: string, who: string): CategoryKey[] {
  const whoMain = who.replace(/\([^)]*\)/g, " ");
  const tags: CategoryKey[] = [];
  if (/\b(CBS|IBS)\b|reforma|conformidade tribut/i.test(title)) tags.push("reforma");
  if (/\bMEI\b/.test(whoMain) || /\bMEI\b/.test(title)) tags.push("mei");
  if (/simples/i.test(whoMain) || /\bsimples\b/i.test(title)) tags.push("simples");
  if (/empregador/i.test(whoMain) || /13º|jornada|esocial|fgts/i.test(title)) tags.push("folha");
  if (/\bPJ\b|lucro (presumido|real)/i.test(whoMain)) tags.push("empresas");
  if (/pessoas? f[ií]sicas?/i.test(whoMain)) tags.push("pf");
  return tags.length ? tags : ["outros"];
}

function explicitTags(text: string): CategoryKey[] {
  const out: CategoryKey[] = [];
  for (const part of text.split(",")) {
    const p = norm(part);
    if (!p) continue;
    const cat = CATEGORIES.find((c) => norm(c.key) === p || norm(c.label) === p || norm(c.short) === p);
    const key = cat ? cat.key : "outros";
    if (!out.includes(key)) out.push(key);
  }
  return out;
}

/** Cada linha do painel: "dia | obrigação | quem deve cumprir | categoria" (os dois últimos campos são opcionais). */
export function parseMonth(text: string): CalendarItem[] {
  return (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length === 1) return { day: "", title: parts[0], who: "", tags: inferTags(parts[0], "") };
      const [day, title = "", who = "", cats = ""] = parts;
      const explicit = explicitTags(cats);
      return { day, title, who, tags: explicit.length ? explicit : inferTags(title, who) };
    })
    .filter((it) => it.title);
}

export type Holiday = { month: number; day: number; name: string };

/** Feriados: uma linha por data, no formato "dd/mm | nome". */
export function parseHolidays(text: string): Holiday[] {
  return (text || "")
    .split("\n")
    .map((line) => {
      const [date = "", name = ""] = line.split("|").map((p) => p.trim());
      const m = date.match(/^(\d{1,2})\/(\d{1,2})/);
      return m && name ? { day: Number(m[1]), month: Number(m[2]) - 1, name } : null;
    })
    .filter((h): h is Holiday => Boolean(h));
}

export const KIND_LABEL: Record<string, string> = { ebook: "E-book", calendario: "Calendário", planilha: "Planilha", outro: "Material" };
