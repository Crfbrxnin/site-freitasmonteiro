/**
 * Artigos adicionados depois da primeira publicação do site.
 * Cada lote entra uma única vez no banco, sempre como RASCUNHO: só aparece no site
 * depois de revisado e publicado no painel (/admin/blog).
 */
export type DraftPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  serviceSlug: string;
  coverImage: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  content: string;
};

/** `publish: true` publica o lote na hora (usado para notícias pedidas pelo escritório); sem isso, entra como rascunho. */
export const DRAFT_BATCHES: { key: string; publish?: boolean; posts: DraftPost[] }[] = [
  {
    key: "drafts_2026_12_reforma_tributaria",
    posts: [
      {
        slug: "ibs-e-cbs-simplificacao-ou-mais-complexidade",
        title: "IBS e CBS: a simplificação prometida e a complexidade que chegou",
        excerpt:
          "A Reforma Tributária nasceu com a promessa de simplificar. Na prática, quem empreende e quem faz contabilidade está diante de uma pilha de regras novas. Esta é a minha leitura.",
        category: "impostos-e-tributacao",
        serviceSlug: "planejamento-tributario",
        coverImage: "/images/calculadora.jpg",
        coverAlt: "Calculadora e óculos sobre um caderno de anotações, em preto e branco",
        metaTitle: "IBS e CBS: simplificação ou mais complexidade?",
        metaDescription:
          "O que são IBS e CBS, como fica a transição até 2033 e por que, na visão de um contador, a simplificação prometida ainda não chegou às pequenas empresas.",
        content: `A Reforma Tributária foi apresentada com uma palavra: simplificação. Cinco tributos sobre o consumo dão lugar a dois, com regras iguais no país inteiro. No papel, é difícil ser contra.

Eu trabalho com isso todos os dias e a minha leitura, hoje, é outra. A ideia é boa. A execução está colocando tantas regras novas na mesa que o resultado imediato, para o pequeno e o médio empresário, é mais complexidade, não menos.

## O que são IBS e CBS

A reforma substitui PIS, Cofins, IPI, ICMS e ISS por um modelo de imposto sobre valor agregado dividido em dois:

- **CBS** (Contribuição sobre Bens e Serviços): federal, entra no lugar de PIS e Cofins.
- **IBS** (Imposto sobre Bens e Serviços): de estados e municípios, entra no lugar de ICMS e ISS.

Além deles, existe o Imposto Seletivo, que incide sobre produtos considerados prejudiciais à saúde ou ao meio ambiente.

A lógica é a da não cumulatividade ampla: o imposto pago nas compras vira crédito para abater do imposto devido nas vendas. E a cobrança passa a acontecer no destino, onde está o consumidor, e não mais na origem.

## Onde a simplificação é real

É justo reconhecer o que melhora:

- uma legislação nacional no lugar de 27 regras de ICMS e de milhares de leis municipais de ISS;
- crédito mais amplo, com menos discussão sobre o que dá ou não direito a crédito;
- fim da guerra fiscal entre estados;
- imposto destacado na nota, mais visível para quem paga.

Se o sistema novo funcionasse sozinho, desde o primeiro dia, a conversa seria outra.

## Onde a complexidade aparece

### Dois sistemas ao mesmo tempo

A transição vai até 2033. O ano de 2026 foi de teste. Em 2027, a CBS passa a ser cobrada e PIS e Cofins deixam de existir. Entre 2029 e 2032, ICMS e ISS diminuem aos poucos enquanto o IBS cresce. Só em 2033 o sistema antigo acaba.

Na prática, são anos apurando imposto de dois jeitos. Dois conjuntos de regras, dois controles, duas chances de errar. Para a empresa, isso é custo. Para o contador, é trabalho dobrado.

### Regras gerais com muitas exceções

A promessa era uma alíquota e poucas exceções. O texto final trouxe regimes diferenciados, regimes específicos, alíquotas reduzidas para vários setores, devolução de imposto para famílias de baixa renda e uma lista longa de tratamentos próprios. Cada exceção faz sentido isolada. Somadas, elas devolvem ao sistema boa parte da complexidade que se queria eliminar.

### Regulamentação em andamento

Boa parte das regras depende de normas da Receita Federal e do Comitê Gestor do IBS, que continuam sendo publicadas. Documentos fiscais ganharam campos novos, sistemas precisam ser atualizados e os prazos mudam. Quem acompanha de perto sabe que o que valia há três meses pode não valer mais.

### O Simples Nacional ficou menos simples

A empresa do Simples passa a ter uma decisão que não existia: recolher IBS e CBS por dentro do DAS ou optar pelo regime regular desses dois tributos. A diferença está no crédito que ela transfere para o cliente. Quem vende para outras empresas pode perder competitividade se ficar no modelo que transfere menos crédito. Quem vende para o consumidor final tende a não sentir isso.

É uma conta que precisa ser feita empresa por empresa, e refeita a cada janela de opção.

## Quem paga essa conta

Na minha avaliação, três grupos.

O primeiro é o empresário pequeno e médio, que não tem departamento fiscal nem verba para consultoria e software novos. A grande empresa absorve a mudança. A pequena sente no caixa.

O segundo é o contador. A quantidade de regra nova para estudar, parametrizar e explicar é enorme, e o tempo é o mesmo. Não é reclamação, é constatação: a carga de trabalho da transição recai sobre quem já estava no limite.

O terceiro é o consumidor final. Custo de adaptação, sistema, consultoria e capital de giro vira preço. Quando o empresário e o contador gastam mais para cumprir a regra, esse custo tende a aparecer na prateleira.

Faltou, a meu ver, um olhar mais cuidadoso para a empresa em que o dono vende o almoço para pagar a janta. É essa empresa que mais emprega e é ela que tem menos margem para errar.

## O que fazer agora

Reclamar não resolve a apuração do mês. O que está ao alcance da empresa:

1. **Entender onde ela está.** Regime atual, para quem vende, de quem compra e quanto de imposto existe hoje em cada etapa.
2. **Simular.** Comparar os cenários do Simples com e sem a opção pelo regime regular, e os regimes fora do Simples, com os números reais.
3. **Rever preços e contratos.** Contratos longos precisam prever a mudança de tributos.
4. **Atualizar sistemas e cadastros.** Emissão de nota e cadastro de produtos e serviços são a base de tudo.
5. **Acompanhar os prazos.** As janelas de opção e as datas de início mudam por norma. Vale conferir o calendário vigente antes de decidir.

## Em resumo

A reforma pode entregar um sistema melhor no fim do caminho. Até lá, o caminho é longo e mais complicado do que foi prometido, sobretudo para quem é pequeno. Minha opinião é que a simplificação ainda não chegou, e que cabe a quem faz as regras lembrar de quem tem menos estrutura para cumpri-las.

Se quiser entender como IBS e CBS afetam a sua empresa, conheça o serviço de [planejamento tributário](/servicos/planejamento-tributario).

*Este artigo traz a opinião do autor e reflete as regras conhecidas em dezembro de 2026. Prazos e normas da reforma seguem em regulamentação e podem mudar.*`,
      },
      {
        slug: "split-payment-e-o-fluxo-de-caixa-das-pequenas-empresas",
        title: "Split payment: o que muda no caixa das pequenas e médias empresas",
        excerpt:
          "Com o split payment, o imposto é separado no momento do pagamento e a empresa recebe o valor já líquido. Entenda o mecanismo e por que ele preocupa quem tem o caixa apertado.",
        category: "impostos-e-tributacao",
        serviceSlug: "consultoria-empresarial",
        coverImage: "/images/travessia.jpg",
        coverAlt: "Pessoa de terno atravessando uma faixa de pedestres, em preto e branco",
        metaTitle: "Split payment e o fluxo de caixa das pequenas empresas",
        metaDescription:
          "O que é o split payment da Reforma Tributária, como ele afeta o capital de giro e o que pequenas e médias empresas podem fazer para se preparar.",
        content: `De tudo o que a Reforma Tributária traz, o split payment é o ponto que mais me preocupa quando penso nas pequenas e médias empresas. Não pelo imposto em si, que já era devido, mas pelo momento em que o dinheiro sai.

## O que é o split payment

Split payment é o pagamento dividido. Quando o cliente paga uma compra, o sistema financeiro separa o valor em duas partes na hora da liquidação:

- a parte do imposto (IBS e CBS) vai direto para os cofres públicos;
- a parte restante vai para a conta da empresa que vendeu.

Ou seja, a empresa passa a receber o valor já líquido do imposto.

## Como é hoje

Hoje a empresa recebe o valor cheio da venda e recolhe os tributos depois, em geral no mês seguinte. Durante esse intervalo, o dinheiro do imposto fica no caixa.

Todo mundo sabe que esse dinheiro não é da empresa. Mas, na vida real, ele ajuda a girar o negócio: paga fornecedor, cobre a folha, segura o mês em que o cliente atrasou. Para muita empresa pequena, esse intervalo funciona como um capital de giro sem juros.

## O que muda

Com o split payment, esse intervalo deixa de existir. O imposto sai no mesmo instante em que o pagamento entra.

Um exemplo simples, com números redondos apenas para ilustrar: numa venda de R$ 10.000 com R$ 2.000 de tributos, hoje a empresa recebe R$ 10.000 e paga os R$ 2.000 semanas depois. Com o split, ela recebe R$ 8.000 na hora. O imposto é o mesmo. O caixa disponível durante o mês não é.

A empresa que usava esse dinheiro para girar vai precisar de outra fonte: reserva própria, prazo maior com fornecedor ou crédito bancário. E crédito, no Brasil, custa caro, principalmente para quem é pequeno.

## E os créditos?

O desenho do sistema prevê que os créditos de imposto das compras sejam reconhecidos de forma mais rápida, e há um modelo em que o próprio sistema calcula o valor a separar já considerando os créditos da empresa. Isso reduz o impacto.

Reduz, mas não elimina. E depende de tecnologia funcionando bem, em tempo real, entre bancos, meios de pagamento e Fisco. Enquanto isso não estiver provado na prática, prefiro orientar o cliente a se preparar para o cenário mais apertado.

## Quando começa

Segundo o que a Receita Federal informou até a publicação deste artigo, o split payment começa de forma gradual e facultativa a partir do segundo semestre de 2027, em operações entre empresas, e sem incluir cartões na fase inicial. A obrigatoriedade ficou para depois e ainda depende de ato oficial com a data.

Há tempo para se organizar. Não é motivo para deixar para depois.

## Minha opinião

O objetivo do split payment é reduzir sonegação e inadimplência, e isso é legítimo. O problema é o efeito colateral.

Quem desenhou o mecanismo parece ter olhado para a arrecadação e pouco para o empresário que vende o almoço para pagar a janta. Para a grande empresa, com caixa e acesso a crédito barato, é um ajuste de tesouraria. Para a pequena e a média, que vivem com margem curta, tirar o fôlego do caixa pode ser a diferença entre fechar o mês ou não.

E custo financeiro, como qualquer outro, tende a ir para o preço. No fim da linha, quem paga é o consumidor.

A implantação gradual foi uma decisão acertada. Eu gostaria de ver, além dela, regras de transição pensadas especificamente para as empresas menores.

## Como se preparar

1. **Meça a dependência.** Quanto do seu capital de giro hoje vem do intervalo entre receber a venda e pagar o imposto? Esse é o valor que vai faltar.
2. **Projete o fluxo de caixa** com o recebimento líquido, mês a mês.
3. **Revise prazos.** Negocie prazos de pagamento com fornecedores e de recebimento com clientes.
4. **Reveja a formação de preço** considerando o custo financeiro novo.
5. **Monte uma reserva** aos poucos, antes da obrigatoriedade.
6. **Organize os créditos.** Compras com nota correta e cadastro em ordem são o que garante o crédito a que a empresa tem direito.
7. **Converse com o banco e com o fornecedor do seu sistema** sobre como vão operar o split.

## Em resumo

O split payment não aumenta o imposto, mas muda a hora em que ele sai do caixa. Para quem trabalha com folga, é um detalhe. Para quem trabalha no limite, é um assunto para tratar agora, com números na mão.

Se quiser projetar o efeito no caixa da sua empresa, conheça a [consultoria empresarial](/servicos/consultoria-empresarial) ou solicite um [diagnóstico contábil inicial](/diagnostico).

*Este artigo traz a opinião do autor e reflete as regras conhecidas em dezembro de 2026. O cronograma do split payment depende de atos da Receita Federal e do Comitê Gestor do IBS e pode mudar.*`,
      },
    ],
  },
  {
    key: "news_2026_12_09_cbs_cae",
    publish: true,
    posts: [
      {
        slug: "cae-do-senado-aprova-aliquota-de-10-5-para-a-cbs-em-2027",
        title: "CAE do Senado aprova alíquota de 10,5% para a CBS em 2027",
        excerpt:
          "Comissão de Assuntos Econômicos aprovou a alíquota de referência da CBS em 10,5%, abaixo dos 11,3% calculados pelo TCU. O texto ainda precisa ser votado no plenário do Senado.",
        category: "noticias-e-atualizacoes",
        serviceSlug: "planejamento-tributario",
        coverImage: "/images/edificio.jpg",
        coverAlt: "Fachada de edifício comercial com janelas de vidro, em preto e branco",
        metaTitle: "CAE do Senado aprova alíquota de 10,5% para a CBS em 2027",
        metaDescription:
          "A Comissão de Assuntos Econômicos do Senado aprovou alíquota de referência de 10,5% para a CBS em 2027, 0,8 ponto abaixo do cálculo do TCU. Falta a votação em plenário.",
        content: `A Comissão de Assuntos Econômicos (CAE) do Senado aprovou nesta quarta-feira, 9 de dezembro, a alíquota de referência de 10,5% para a Contribuição sobre Bens e Serviços (CBS) em 2027. A votação foi simbólica.

O percentual ficou 0,8 ponto percentual abaixo do cálculo do Tribunal de Contas da União (TCU), que havia chegado a 11,3%.

## O que foi aprovado

- **Alíquota de referência da CBS para 2027:** 10,5%.
- **Cálculo do TCU:** 11,3%.
- **Diferença:** 0,8 ponto percentual.
- **Relator:** senador Eduardo Braga (MDB-AM).

Segundo o relatório, a diferença em relação ao TCU vem das premissas usadas no cálculo, entre elas a estimativa de quanto do imposto devido deixa de ser arrecadado.

## Próximos passos

O projeto de resolução ainda precisa ser votado no plenário do Senado. O prazo para essa votação termina em 15 de dezembro. Se o plenário não votar até lá, vale para 2027 a alíquota calculada pelo TCU, de 11,3%.

## O que é a CBS

A CBS é o tributo federal criado pela Reforma Tributária. Ela substitui o PIS e a Cofins a partir de 1º de janeiro de 2027.

Em 2027 e 2028, a CBS é cobrada com redução de 0,1 ponto percentual, e o IBS, tributo de estados e municípios, tem alíquota de 0,1%.

*Texto publicado em 9 de dezembro de 2026, com informações divulgadas pela imprensa. A alíquota só se torna definitiva depois da votação em plenário.*`,
      },
    ],
  },
];
