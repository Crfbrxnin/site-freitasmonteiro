import "server-only";

/**
 * Materiais cadastrados pelo código, uma única vez. O PDF não fica aqui: é enviado pelo painel e só é entregue depois do contato.
 * Depois de importado, o material é editado normalmente no painel (/admin/materiais).
 */
export const MATERIAL_IMPORTS = [
  {
    key: "material_import_10_prompts_claude",
    slug: "10-prompts-do-claude-para-o-seu-negocio",
    title: "10 prompts do Claude para o seu negócio",
    position: 1,
    data: {
      kind: "ebook",
      short: "Caixa, preço, impostos, cobrança e automação: prompts prontos para copiar, preencher e usar no dia a dia da sua empresa.",
      description: "## 5 prompts para usar agora\n\nCopie, troque o que está entre [colchetes] pelos dados da sua empresa e cole no Claude (claude.ai).\n\n### 1. Fluxo de caixa\n\n```\nCom saldo de hoje de R$ [VALOR], estas contas a pagar e estes valores a receber dos próximos 30 dias, monte meu fluxo de caixa dia a dia e me mostre o dia de maior aperto: [COLE]\n```\n\n### 2. Preço de venda\n\n```\nMeu custo é R$ [VALOR], o imposto é [X]%, a taxa do cartão [X]% e as despesas fixas [X]% do faturamento. Quero [X]% de lucro. Calcule o preço de venda e mostre a conta.\n```\n\n### 3. Quanto preciso vender\n\n```\nMeus custos fixos somam R$ [VALOR] por mês e de cada R$ 100 vendidos sobram R$ [VALOR]. Quanto preciso vender por mês e por dia para não ter prejuízo?\n```\n\n### 4. Maquininha\n\n```\nAnalise o relatório da minha maquininha anexado e me diga quanto paguei de taxa e de antecipação no mês, em reais e em percentual do que vendi.\n```\n\n### 5. Cobrança\n\n```\nEscreva mensagens de WhatsApp educadas e firmes para cobrar estes clientes em atraso, com valor, vencimento e uma proposta de pagamento: [LISTA]\n```\n\n## No material completo\n\nOs 10 prompts em versão detalhada, cada um com o que anexar e uma dica de uso:\n\n1. Fluxo de caixa dos próximos 30 dias\n2. Separar o que é da empresa e o que é seu\n3. Preço de venda que dá lucro\n4. Quanto preciso vender por mês\n5. Vou estourar o teto do MEI?\n6. Quanto a maquininha está levando\n7. Onde cortar gastos sem afetar o negócio\n8. Cobrar cliente em atraso sem perder o cliente\n9. Entender uma guia, notificação ou cobrança\n10. Planilha ou automação sob medida\n\nO Claude organiza e calcula rápido, mas decisões de imposto e de regime são do seu contador. Use as respostas para chegar preparado na conversa.",
      coverImage: "/images/materiais/10-prompts-capa.jpg",
      priceLabel: "",
      externalUrl: "",
      seoTitle: "10 prompts do Claude para o seu negócio | Bruno Freitas Contabilidade",
      metaDescription: "Prompts prontos para usar no Claude: fluxo de caixa, preço de venda, ponto de equilíbrio, taxas da maquininha e cobrança. Cinco gratuitos na página e dez no material completo.",
    },
  },
];
