# Revisão de evidências — dossiês de heróis, lote 001 / passagem 002

Data: 2026-12-18  
Escopo: auditoria dos mesmos 50 personagens do lote 001.  
Status: pesquisa; não integrada ao banco do quiz, algoritmo, ranking ou Worker.

## Objetivo

Aprofundar as sugestões provisórias da primeira passagem, remover associações que dependiam de inferência genérica e conferir se as fontes correspondem à identidade e continuidade corretas.

## Resultado

- Personagens revisados: **50/50**
- Perfis que permanecem com ao menos uma sugestão: **10**
- Sugestões de dimensão que permanecem: **13**
- Perfis sem nota: **40**
- Novas notas adicionadas: **0**
- Notas removidas por evidência insuficiente ou contaminação de continuidade: **7**

As notas numéricas restantes continuam provisórias. Fontes oficiais podem sustentar a existência de uma dimensão sem justificar, sozinhas, a precisão de um valor como 82 ou 94. A escala precisa ser calibrada com âncoras comportamentais antes de integração.

## Correções feitas

| ID | Personagem | Revisão |
|---:|---|---|
| 38 | Aquaman | Removidas lealdade e independência. A fonte descreve origem, exílio, reinado e papel de ponte entre mundos, mas não fornece comportamento específico para essas notas. |
| 66 | Batgirl — Cassandra Cain | Mantidas independência e empatia. Removida justiça: reconhecer bem e mal não demonstra, por si só, comportamento de justiça. |
| 73 | Batwoman — Kate Kane | Mantida justiça. Removida independência porque a justificativa anterior dependia de adaptação televisiva, não da continuidade dos quadrinhos escolhida. |
| 156 | Shazam — Billy Batson | Mantida justiça. Removida empatia: a frase geral sobre ajudar pessoas necessitadas não é evidência comportamental específica. |
| 194 | Cyborg — Victor Stone | Mantida justiça/proteção de inocentes. Removida empatia: salvar inocentes não prova, por si só, consideração direta por estados emocionais alheios. |
| 201 | Daredevil — Matt Murdock | Mantida justiça. Removida lealdade, que era inferida de sua defesa da comunidade. |

## Sugestões que permanecem após a revisão

| ID | Personagem | Dimensões ainda sugeridas | Observação |
|---:|---|---|---|
| 66 | Cassandra Cain | Independência 88; Empatia 84 | Ações narrativas específicas; empatia ligada a uma escolha localizada. |
| 68 | Stephanie Brown | Independência 86; Justiça 82 | Sabotou os planos criminosos do pai e procurou responsabilização. |
| 70 | Bruce Wayne | Justiça 88; Estratégia 86 | Missão preventiva e planos de contingência descritos pela DC. |
| 71 | Dick Grayson | Independência 88 | Escolhe caminho próprio e evita reproduzir o estilo controlador e solitário de Bruce. |
| 73 | Kate Kane | Justiça 84 | Caracterização oficial explícita de combate à injustiça. |
| 103 | Jefferson Pierce | Justiça 86 | Combate crime/corrupção e busca fortalecer a comunidade. |
| 142 | Karen Beecher | Lealdade 82 | A DC a descreve como explicitamente leal. |
| 156 | Billy Batson | Justiça 86 | Chamado a impedir o mal; requer exemplos narrativos mais específicos. |
| 194 | Victor Stone | Justiça 84 | Coloca conflitos internos de lado para salvar vidas inocentes. |
| 201 | Matt Murdock | Justiça 94 | A Marvel descreve sua paixão por justiça; valor alto requer calibração. |

Aquaman não permanece na lista de sugestões, mas seu dossiê e fonte continuam registrados.

## Fontes oficiais adicionais ou revalidadas

- DC — Batman: motivação de prevenir tragédias semelhantes e preparação para emergências: https://www.dc.com/characters/batman
- DC — Nightwing: Dick Grayson escolhe seu próprio caminho e evita tornar-se controlador e solitário como Bruce: https://www.dc.com/characters/nightwing
- DC — Cassandra Cain: ruptura com o controle abusivo do pai e adoção de uma vida heroica: https://www.dc.com/characters/cassandra-cain
- DC — Stephanie Brown: sabota os planos do pai e compartilha informações com Batman, Robin e polícia: https://www.dc.com/characters/stephanie-brown
- DC — Batwoman: Kate Kane é descrita como alguém que luta sua própria batalha contra a injustiça: https://www.dc.com/characters/batwoman
- DC — Black Lightning: Jefferson busca fortalecer comunidades, além de combater criminosos: https://www.dc.com/characters/black-lightning
- DC — Bumblebee: Karen é descrita como inabalavelmente leal: https://www.dc.com/characters/bumblebee
- DC — Shazam: a caracterização de Billy como campeão que impede o mal é ampla e não sustenta, isoladamente, empatia: https://www.dc.com/characters/shazam
- DC — Cyborg: Victor deixa conflitos internos de lado para salvar vidas inocentes: https://www.dc.com/characters/cyborg
- Marvel — Daredevil: Matt Murdock é descrito como defensor de Hell's Kitchen e personagem com paixão por justiça: https://latency.marvel.com/comics/discover/877/daredevil-legacy
- Marvel — Colossus: a Marvel o descreve como gentil, mas a descrição isolada ainda não foi convertida em nota: https://share.marvel.com/comics/discover/445/colossus
- Marvel — Black Panther: o material oficial localizado nesta rodada era um perfil de RPG de Marvel Rivals; não foi usado para pontuação da continuidade principal dos quadrinhos: https://cdn.marvel.com/u/prod/marvel/i/pdf/MMRPG_MarvelRivals_20241220.pdf
- Marvel — Cyclops: o material localizado era de X-Men '97/RPG; não foi transferido para os quadrinhos: https://cdn.marvel.com/u/prod/marvel/i/pdf/MMRPG_XMen97_20240517.pdf

## Casos em que a fonte foi rejeitada por incompatibilidade ou insuficiência

- **Falcon (ID 251):** resultado oficial recuperado descrevia Joaquin Torres, enquanto o registro da API selecionado é Sam Wilson. Não transferir evidências entre os dois.
- **Black Panther (ID 106):** fonte recuperada era perfil de RPG de Marvel Rivals, não evidência suficiente para o recorte de quadrinhos.
- **Cyclops (ID 196):** material localizado era de X-Men '97; não generalizar para a continuidade dos quadrinhos.
- **Kate Kane (ID 73):** informação sobre a saída de West Point que apareceu em pesquisa anterior estava associada a adaptação; foi retirada como evidência do perfil de quadrinhos.
- **Aquaman (ID 38):** ser rei e representar dois mundos não é evidência suficiente para lealdade ou independência.
- **Shazam (ID 156) e Cyborg (ID 194):** a linguagem ampla de ajudar ou salvar pessoas não basta para atribuir empatia sem comportamento mais específico.
- **Daredevil (ID 201):** proteger uma comunidade não prova lealdade generalizada.

## Regra para a próxima passagem

1. Buscar ações, decisões, relações e conflitos em histórias identificáveis.
2. Registrar a continuidade e não importar evidência de série, filme ou RPG para os quadrinhos.
3. Pontuar somente a dimensão diretamente sustentada.
4. Não converter um único gesto em traço universal sem evidência de padrão.
5. Separar sustentação da dimensão da calibração do valor numérico.
6. Manter `null` quando a fonte não sustentar uma dimensão.

## Próxima etapa

Continuar a pesquisa narrativa dos 40 perfis ainda sem nota, começando por personagens para os quais existam fontes editoriais primárias compatíveis com a versão selecionada. Só depois da cobertura e calibração desta rodada, avançar ao próximo lote de 50.

Nenhuma alteração foi feita no quiz de produção ou no deploy.
