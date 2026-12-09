import Link from "next/link";
import { countMaterialLeads, listMaterials } from "@/lib/repo";
import { KIND_LABEL } from "@/lib/calendar";
import { Badge, ButtonLink, PageTitle } from "@/components/admin/ui";

export default async function AdminMaterials() {
  const [items, counts] = await Promise.all([listMaterials({ includeInactive: true }), countMaterialLeads()]);
  return (
    <>
      <PageTitle
        title="Materiais"
        description="E-books, calendários e modelos em PDF. O visitante informa nome, e-mail e WhatsApp para baixar, e cada download vira um lead. O calendário para consulta na tela é editado em Conteúdo › Calendário contábil."
        action={<ButtonLink href="/admin/materiais/novo">Novo material</ButtonLink>}
      />
      <ul className="divide-y divide-[var(--line)] rounded-2xl border hairline bg-[var(--surface)]">
        {items.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="tnum w-6 text-sm muted">{m.position}</span>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/materiais/${m.id}`} className="font-medium hover:underline">
                {m.title}
              </Link>
              <p className="truncate text-xs muted">
                {KIND_LABEL[m.kind] || "Material"} · /materiais/{m.slug} · {counts[m.slug] ?? 0} download(s) com contato
              </p>
            </div>
            {!m.file && !m.externalUrl && <Badge tone="warn">Sem arquivo</Badge>}
            {m.externalUrl && <Badge>Pago · link externo</Badge>}
            {m.active ? <Badge tone="ok">Ativo</Badge> : <Badge>Inativo</Badge>}
            <Link href={`/materiais/${m.slug}`} target="_blank" className="text-sm underline underline-offset-2">
              Ver
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="px-5 py-10 text-center muted">Nenhum material cadastrado. Clique em “Novo material” para enviar o primeiro PDF.</li>}
      </ul>
    </>
  );
}
