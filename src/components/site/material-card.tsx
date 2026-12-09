import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@flux-icons/react";
import { Monogram } from "./brand";
import { KIND_LABEL } from "@/lib/calendar";
import type { Material } from "@/lib/types";

export function MaterialCover({ material, className = "" }: { material: Material; className?: string }) {
  return (
    <div className={`theme-tinta relative aspect-[3/4] overflow-hidden rounded-xl ${className}`}>
      {material.coverImage ? (
        <Image src={material.coverImage} alt="" fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <span className="label muted">{KIND_LABEL[material.kind] || "Material"}</span>
          <Monogram title="" className="absolute -right-6 -bottom-8 h-56 w-auto opacity-[0.08]" />
          <p className="display relative text-3xl leading-[0.98]">{material.title}</p>
        </div>
      )}
    </div>
  );
}

export function MaterialCard({ material }: { material: Material }) {
  const paid = Boolean(material.externalUrl);
  return (
    <article className="group relative flex flex-col">
      <MaterialCover material={material} />
      <div className="mt-5 flex items-center gap-3 label muted">
        <span className="accent">{KIND_LABEL[material.kind] || "Material"}</span>
        <span aria-hidden className="h-px w-5 bg-current opacity-40" />
        <span>{paid ? material.priceLabel || "Pago" : "Gratuito"}</span>
      </div>
      <h3 className="display mt-3 text-[1.9rem] leading-[1.02]">
        <Link href={`/materiais/${material.slug}`} className="after:absolute after:inset-0">
          {material.title}
        </Link>
      </h3>
      {material.short && <p className="mt-3 line-clamp-3 leading-relaxed muted">{material.short}</p>}
      <span className="label mt-5 inline-flex items-center gap-2">
        {paid ? "Ver detalhes" : "Baixar"} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
