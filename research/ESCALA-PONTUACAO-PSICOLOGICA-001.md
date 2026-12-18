# Escala de Pontuação Psicológica — Versão 001

## Objetivo e estado

Esta escala padroniza a conversão de evidências narrativas em valores de 0 a 100 para as oito dimensões do WHO ARE YOU? Ela é um protocolo editorial de pontuação, não um teste psicológico clínico nem uma afirmação científica sobre personagens fictícios.

**Estado:** proposta metodológica para validação antes da integração. Os números já existentes nos dossiês 001 continuam provisórios e não devem ser tratados como notas finais até serem recalibrados por esta escala.

## 1. O que a nota representa

A nota representa a intensidade e a consistência com que um comportamento associado a uma dimensão aparece na continuidade definida para aquele personagem.

- 0 não significa ausência absoluta do traço em toda a ficção; significa evidência consistente no polo baixo dentro do recorte analisado.
- 50 representa comportamento misto, situacional ou sem direção estável demonstrada.
- 100 representa evidência muito consistente e recorrente do polo alto no recorte.
- A nota não mede qualidade moral, poder, competência, popularidade ou probabilidade estatística.
- A nota não é confiança. Confiança deve ser armazenada separadamente.

A escala é relativa ao significado operacional de cada dimensão, mas as âncoras gerais abaixo são comuns a todas.

## 2. Âncoras gerais

| Faixa | Interpretação | Requisito comportamental |
|---:|---|---|
| 0–19 | Polo baixo muito consistente | Escolhas repetidas apontam para o polo baixo, inclusive quando havia alternativas plausíveis; contraexemplos foram examinados. |
| 20–39 | Polo baixo moderado | Há mais decisões no polo baixo do que no alto, em mais de um contexto narrativo. |
| 40–60 | Misto, equilibrado ou indeterminado | Evidências divididas, fortemente contextuais ou insuficientes para direção confiável. Não usar 50 como preenchimento automático. |
| 61–80 | Polo alto moderado | Escolhas repetidas apontam para o polo alto em diferentes situações, com algum custo ou conflito real. |
| 81–100 | Polo alto muito consistente | Padrão recorrente e bem corroborado em diferentes arcos; escolhas mantidas sob pressão, com custos e contraevidência explicitamente avaliados. |

Não atribuir 0, 50 ou 100 por conveniência. Se não há evidência suficiente, usar `null`, não 50.

## 3. Requisitos mínimos para uma nota

Uma dimensão só recebe nota quando o dossiê contém:

1. **Comportamentos observáveis:** decisões, ações, omissões deliberadas ou consequências atribuíveis ao personagem. Adjetivos promocionais isolados não bastam.
2. **Recorrência:** preferencialmente ao menos três evidências narrativas independentes, distribuídas por dois arcos ou contextos distintos.
3. **Triangulação:** ao menos duas fontes editoriais confiáveis, sempre que disponíveis. Sinopses podem localizar histórias, mas não substituem cenas ou material narrativo.
4. **Contraprova:** busca explícita por decisões que apontem para o polo oposto, explicando se são exceções, mudança de fase ou padrão contraditório.
5. **Continuidade:** todas as evidências pertencem à mesma identidade e continuidade declaradas. Não combinar quadrinhos, animação, cinema, jogos ou hospedeiros sem justificativa explícita.

Se o personagem só tiver uma evidência forte ou uma sinopse curta, registrar a evidência e manter a dimensão como `null` até haver base suficiente.

## 4. Como escolher o ponto dentro da faixa

A faixa é escolhida primeiro; o valor dentro dela é escolhido pela força da recorrência:

- Parte inferior da faixa: padrão pouco recorrente, com contraexemplos relevantes.
- Centro da faixa: padrão claro, mas com exceções ou dependência de contexto.
- Parte superior da faixa: padrão recorrente, consistente e sustentado por decisões sob pressão.

O número específico deve vir acompanhado de uma justificativa que explique por que ele está naquele ponto, e não apenas na faixa vizinha. Evitar precisão fictícia: se a evidência só permite distinguir “alto moderado” de “misto”, não alegar que 87 é mais correto que 84.

## 5. Confiança separada da nota

Cada dimensão pontuada deve guardar também um campo `confidence`:

| Confiança | Uso |
|---|---|
| `high` | Evidência direta, recorrente, diversificada e bem corroborada, com continuidade estável e contraprovas examinadas. |
| `medium` | Evidência direta e coerente, mas com cobertura limitada de arcos, fontes ou situações. |
| `low` | Evidência parcial, indireta ou dependente de sinopses; deve ter peso reduzido e pode não atingir o requisito para nota final. |
| `very-low` | Evidência insuficiente ou identidade/continuidade incerta; não entra no cálculo. Preferir `null`. |

A qualidade da fonte (L1/L2/L3) não é a mesma coisa que confiança. L1/L2/L3 descreve a proximidade/qualidade da evidência; confiança descreve o quanto o conjunto sustenta a inferência daquela dimensão. Não converter automaticamente L1 em `high` nem L2 em `medium`.

## 6. Definições operacionais das oito dimensões

As definições abaixo orientam o que deve ser observado; não são julgamentos morais.

### Estratégia
Capacidade e tendência de planejar, antecipar consequências, adaptar planos e usar informação para atingir objetivos.
- Polo alto: planejamento deliberado, antecipação, adaptação e avaliação de riscos demonstrados em decisões.
- Polo baixo: decisões repetidamente improvisadas ou sem consideração de consequências, mesmo quando há oportunidade e capacidade de planejar.
- Não confundir com inteligência, conhecimento técnico, genialidade ou poder.

### Coragem
Disposição para agir diante de medo, risco ou custo percebido.
- Polo alto: enfrenta riscos relevantes apesar de reconhecer o perigo, com escolhas repetidas e não apenas um ato isolado.
- Polo baixo: evita sistematicamente riscos relevantes mesmo quando valores ou objetivos importantes estão em jogo.
- Não confundir com invulnerabilidade, força física, imprudência ou ausência de medo.

### Ambição
Intensidade com que persegue objetivos de crescimento, conquista, influência ou realização pessoal.
- Polo alto: estabelece metas elevadas e investe esforços recorrentes para alcançá-las, inclusive diante de obstáculos.
- Polo baixo: demonstra pouco interesse recorrente em expansão, status, conquista ou objetivos de longo prazo.
- Não confundir com ganância, maldade, poder ou simples cumprimento do dever.

### Empatia
Atenção aos estados, necessidades e perspectivas de outras pessoas, com respostas que consideram esses estados.
- Polo alto: percebe perspectivas alheias e adapta decisões para considerar necessidades e impactos emocionais ou sociais.
- Polo baixo: ignora ou desconsidera repetidamente perspectivas e necessidades alheias quando poderia reconhecê-las.
- Não confundir com salvar pessoas, ser gentil em uma sinopse ou pertencer a uma equipe.

### Independência
Preferência e capacidade de formar juízo próprio e agir sem depender excessivamente de aprovação, direção ou validação externa.
- Polo alto: toma decisões próprias, questiona autoridades e sustenta escolhas com responsabilidade.
- Polo baixo: depende consistentemente de direção ou aprovação externa para decidir, mesmo em situações em que poderia agir por conta própria.
- Não confundir com isolamento, teimosia, rebeldia automática ou trabalhar sozinho.

### Controle
Tendência a regular impulsos, emoções e ações, manter disciplina e administrar situações sob pressão.
- Polo alto: demonstra autorregulação, disciplina e contenção consistentes, inclusive sob provocação ou estresse.
- Polo baixo: age repetidamente por impulso ou perde a regulação diante de pressão, com consequências observáveis.
- Não confundir com controlar outras pessoas, ter poderes de controle ou ocupar posição de autoridade.

### Lealdade
Compromisso sustentado com pessoas, grupos ou princípios aos quais o personagem escolheu se vincular.
- Polo alto: mantém compromissos e protege vínculos mesmo diante de custos, sem ignorar conflitos legítimos.
- Polo baixo: abandona ou trai compromissos de forma recorrente e sem justificativa coerente.
- Não confundir com obediência cega, amizade isolada, patriotismo presumido ou pertencer a uma equipe.

### Justiça
Compromisso demonstrado com tratamento justo, responsabilidade, direitos e reparação de danos.
- Polo alto: considera princípios e impactos sobre diferentes pessoas, enfrenta abusos e aceita limites para agir de modo justo.
- Polo baixo: aplica padrões duplos ou desconsidera sistematicamente direitos e danos causados a terceiros.
- Não confundir com alinhamento “good”, profissão de herói, vingança, punição ou reputação moral.

## 7. Tratamento de contradições e evolução

- Registrar mudança de comportamento por fase/arco quando houver evolução real.
- Não transformar um evento extremo em traço estável sem recorrência.
- Não apagar contradições relevantes para produzir um perfil simples.
- Se duas fases forem incompatíveis, delimitar a fase ou manter `null`; não tirar média automática entre versões.
- Em personagens com alters, hospedeiros, mantos ou múltiplas continuidades, pontuar apenas a identidade claramente delimitada.

## 8. Registro de cada dimensão

Formato conceitual recomendado:

```json
{
  "score": 72,
  "confidence": "medium",
  "evidenceLevel": "L1",
  "rationale": "Justificativa ligada a decisões observáveis em mais de um arco.",
  "evidence": [
    {
      "event": "Decisão ou cena específica",
      "context": "Arco/edição/episódio e continuidade",
      "direction": "supports-high",
      "source": "https://..."
    }
  ],
  "counterEvidence": [
    {
      "event": "Contraexemplo relevante",
      "context": "Arco/edição/episódio",
      "interpretation": "Por que limita, contextualiza ou contradiz a inferência."
    }
  ]
}
```

Se não atingir os requisitos mínimos, não criar objeto de dimensão: manter a ausência/null de forma explícita no formato de dados adotado pelo projeto.

## 9. Regra de integração no quiz

- Não integrar as notas provisórias dos dossiês 001 como notas finais sem recalibração.
- Não adicionar personagens sem evidência apenas para aumentar o catálogo.
- Perfis parciais podem ser considerados pelo algoritmo somente com cobertura e confiança visíveis, sem preencher dimensões ausentes.
- O algoritmo deve distinguir compatibilidade baseada em evidência de resultado com cobertura limitada; não apresentar ambos como igualmente confiáveis.
- Antes de publicar uma nova base, executar testes de schema, continuidade, duplicidade de IDs, cobertura por dimensão, ordenação e simulações com perfis parciais.
- Qualquer alteração de algoritmo deve ser testada contra a versão anterior e não pode fazer um perfil sem evidência superar um perfil documentado por efeito de valores neutros artificiais.

## 10. Estado dos números do lote 001

As sugestões atualmente registradas para Cassandra Cain, Stephanie Brown, Bruce Wayne, Dick Grayson, Kate Kane, Jefferson Pierce, Karen Beecher, Billy Batson, Victor Stone e Matt Murdock são hipóteses de trabalho. Elas devem ser revistas uma a uma sob esta escala antes de qualquer integração final. Em particular, notas baseadas em uma única sinopse promocional podem precisar ser removidas ou ficar como `null`.
