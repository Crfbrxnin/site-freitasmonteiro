export const MONTHS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

export type CalendarItem = { day: string; title: string; who: string };

/** Cada linha do painel: "dia | obrigação | quem deve cumprir" (o terceiro campo é opcional). */
export function parseMonth(text: string): CalendarItem[] {
  return (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length === 1) return { day: "", title: parts[0], who: "" };
      return { day: parts[0], title: parts[1] || "", who: parts.slice(2).join(" | ") };
    })
    .filter((it) => it.title);
}

export const KIND_LABEL: Record<string, string> = { ebook: "E-book", calendario: "Calendário", planilha: "Planilha", outro: "Material" };
