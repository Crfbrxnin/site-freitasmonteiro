"use client";

import { useState } from "react";

/** Bloco de texto para copiar (prompts, modelos de mensagem). Vem dos blocos de código do Markdown. */
export function PromptBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão: o texto continua selecionável */
    }
  };
  return (
    <div className="prompt-block">
      <p>{text}</p>
      <button type="button" onClick={copy} className="label" aria-live="polite">
        {copied ? "Copiado" : "Copiar prompt"}
      </button>
    </div>
  );
}
