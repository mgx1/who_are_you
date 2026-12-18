# Revisão híbrida contínua — lote 005 (50 personagens)

## Escopo e seleção

- 50 personagens selecionados do catálogo oficial Akabab, em ordem crescente de ID, acima de 390.
- IDs já presentes nos lotes/dossiês de pesquisa anteriores foram excluídos.
- Faixa selecionada: IDs 391 a 452, com lacunas correspondentes a IDs já pesquisados ou ausentes do catálogo.
- Branch exclusiva: `research/hybrid-profile-continuous-005`.

## Mudança de cobertura solicitada

O objetivo desta rodada é terminar com um perfil utilizável para cada um dos 50 personagens, tentando preencher as oito dimensões. Para não confundir ausência de evidência com neutralidade:

- Cada dimensão deverá ter um valor provisório de 0 a 100.
- Cada dimensão terá confiança e justificativa próprias.
- Quando não houver evidência suficiente, 50 poderá ser usado apenas como placeholder neutro de confiança muito baixa, claramente marcado como não validado.
- Valores provisórios não são fatos nem pontuações finais; precisam de revisão antes de integrar na produção.
- Poderes, powerstats, alinhamento, profissão, reputação e nome continuam proibidos como atalhos de personalidade.

## Primeira passagem — identidade e continuidade

- 50/50 personagens selecionados e registrados.
- Casos especiais já sinalizados: Kool-Aid Man (mascote publicitário), Krypto (personagem animal), Legion (identidades/alterações e agência), Living Tribunal/Man of Miracles/Magus (entidades cósmicas), Leonardo e Michelangelo (múltiplas continuidades de TMNT), Kylo Ren (canon/Legends), Man-Thing (agência e comunicação limitadas), Luna e Mimic (identidade/versões).
- Metadados de publisher e primeira aparição são usados somente para identificação, não para pontuação.

## Passagem média — início

Vinte personagens já receberam revisão inicial de fontes: Kingpin, Klaw, Kraven, Krypto, Kyle Rayner, Kylo Ren, Lady Deathstrike, Leader, Leech, Legion, Leonardo, Light Lass, Lightning Lad, Lightning Lord, Living Tribunal, Lobo, Lizard, Luke Cage, Man-Bat, Mephisto e Mera. A qualidade varia entre fontes oficiais/editoriais e referências especializadas; limitações e continuidades estão anotadas. Outros dez personagens também foram pesquisados nesta atualização: Mach-IV, Machine Man, Magog, Man-Thing, Man-Wolf, Marvel Girl (Rachel Summers), Matt Parkman, Maxima, Medusa e Meltdown. Fontes e ressalvas foram registradas no JSON. Mais nove personagens foram revisados nesta atualização: Match, Maverick, Maya Herrera, Metallo, Metron, Micah Sanders, Michelangelo, Micro Lad e Mimic. Foram anotadas as limitações de versões, idade e agência; fontes secundárias foram marcadas como tais. A pesquisa média também cobriu os casos finais: Kool-Aid Man, Kraven II, Living Brain, Loki, Longshot, Luna, Magus, Man of Miracles, Mandarin e Mantis. Kool-Aid Man e Man of Miracles foram marcados como possíveis não comparáveis ao instrumento atual; Living Brain e Luna têm questões de agência/idade; Loki exige delimitação de fase. Fontes e limitações estão no JSON. A revisão de fontes da passagem média está completa para os 50. Nenhum score foi fechado nesta etapa.

## Passagem detalhada — primeira cobertura completa

- 50/50 personagens receberam valores numéricos provisórios nas oito dimensões.
- Cobertura: 400/400 campos numéricos preenchidos; nenhum campo ficou null.
- Cada dimensão contém confiança e justificativa próprias. A maioria dos valores é de baixa confiança e permanece sujeita à validação de histórias/episódios primários.
- Kool-Aid Man, Living Brain, Living Tribunal e Man of Miracles receberam valores neutros de placeholder com status explícito de não comparáveis/baixa agência. Esses 32 campos não devem ser interpretados como avaliações psicológicas reais.
- Outros casos com ressalvas de continuidade, idade ou agência incluem Legion, Kylo Ren, Luna, Match, Lizard, Man-Bat, Man-Thing, Man-Wolf e Michelangelo.
- Nenhum valor foi integrado à produção. A cobertura completa atende à necessidade de não deixar o quiz com personagens sem dados, mas a qualidade ainda precisa ser validada antes de publicar.

## Regra de leitura dos valores

Os valores de 0 a 100 são estimativas provisórias de pesquisa. Confiança baixa significa que o valor serve para preencher e testar o fluxo do quiz, não que haja evidência forte de personalidade. Os placeholders neutros devem ser tratados como pendência editorial específica, não como neutralidade factual.

## Produção

Pesquisa isolada. Nenhuma alteração no banco de produção, ranking, algoritmo, Worker, branch main ou deploy.
