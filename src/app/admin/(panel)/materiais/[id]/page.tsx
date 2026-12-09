import { notFound } from "next/navigation";
import Link from "next/link";
import { getMaterial } from "@/lib/repo";
import { MATERIAL_FIELDS } from "@/lib/admin-schemas";
import { SchemaForm } from "@/components/admin/schema-form";
import { DangerButton, Notice, PageTitle } from "@/components/admin/ui";
import { deleteMaterialAction, saveMaterialAction } from "../../../actions";

export default async function EditMaterial({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string>> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const isNew = id === "novo";
  const material = isNew ? null : await getMaterial(Number(id), { includeInactive: true });
  if (!isNew && !material) notFound();
  const initial = material ?? { active: true, position: 1, kind: "ebook" };
  return (
    <>
      <PageTitle
        title={isNew ? "Novo material" : material!.title}
        action={
          material ? (
            <Link href={`/materiais/${material.slug}`} target="_blank" className="btn btn-ghost !min-h-11">
              Ver página
            </Link>
          ) : undefined
        }
      />
      {sp.criado && <Notice>Material criado.</Notice>}
      <SchemaForm fields={MATERIAL_FIELDS} initial={initial} action={saveMaterialAction.bind(null, material?.id ?? null)} submitLabel="Salvar material" />
      {material && (
        <form action={deleteMaterialAction} className="mt-10 border-t hairline pt-6">
          <input type="hidden" name="id" value={material.id} />
          <DangerButton confirm={`Excluir "${material.title}"? Os leads já recebidos continuam no painel.`}>Excluir material</DangerButton>
        </form>
      )}
    </>
  );
}
