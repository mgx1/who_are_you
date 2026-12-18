# Revisão editorial da seleção de heróis — 001

Data: 2026-12-18  
Escopo: primeira triagem dos 163 candidatos selecionados diretamente do catálogo Akabab Superhero API 0.3.0.  
Status: pesquisa; não altera o banco de produção, o algoritmo ou o deploy.

## Resultado corrigido

A seleção inicial contém 163 registros, todos com IDs distintos da API. A auditoria de identidade encontrou três pares de registros que representam a mesma pessoa:

| Identidade | IDs | Tratamento |
|---|---:|---|
| Hank Pym | 30 (Ant-Man) e 726 (Yellowjacket) | Manter uma identidade; registrar os dois codinomes |
| Barbara Gordon | 63 (Batgirl) e 505 (Oracle) | Manter uma identidade; registrar evolução de codinome |
| Dick Grayson | 71 (Batman II) e 491 (Nightwing) | Manter uma identidade; registrar evolução de codinome |

Portanto: 163 registros - 3 duplicações excedentes = 160 identidades distintas.

Correção importante: Robin (ID 561) e Robin III (ID 563) não constam na seleção inicial de 163; não devem ser contados como duplicações desta lista. Impulse (ID 340) também não foi selecionado, portanto não é duplicação na lista atual.

## Exclusões editoriais recomendadas

| ID | Personagem | Motivo |
|---:|---|---|
| 17 | Alfred Pennyworth | Personagem coadjuvante/aliado, não um super-herói propriamente dito |
| 729 | Yoda | Herói de sua própria narrativa, mas não pertence ao recorte de super-heróis/personagens de quadrinhos que orienta esta seleção |

Essas exclusões são recomendações de escopo para o quiz, não afirmações de que os personagens não sejam heróis em sentido amplo.

Após deduplicação e essas duas exclusões: 158 candidatos provisórios.

## Casos para decisão conjunta — continuidade, papel heroico ou identidade

| ID | Personagem | Questão a resolver |
|---:|---|---|
| 58 | Azrael | Papel heroico e identidade variam entre fases |
| 233 | Dr Manhattan | Papel moral e heroico ambíguo; não tratar como herói convencional sem delimitar versão |
| 428 | Man-Thing | Herói atípico; verificar se encaixa no escopo do quiz |
| 470 | Moon Knight | Anti-herói/heroísmo em fases distintas |
| 481 | Namor | Alterna entre aliado, herói e antagonista |
| 613 | Spectre | Entidade, hospedeiros e manifestações distintas |
| 724 | X-Man | Versão alternativa de Nate Grey; delimitar continuidade |
| 356 | Jean Grey | Separar personalidade de Jean e manifestações da Fênix |
| 403 | Legion | Múltiplas personalidades e estados; não reduzir a um perfil único sem método específico |

## Casos para decisão conjunta — reconhecimento público e prioridade

Estes personagens são heróis, mas sua prioridade depende do equilíbrio desejado entre reconhecimento amplo e diversidade de universos:

- 61 — Banshee
- 169 — Chamber
- 388 — Kilowog
- 475 — Mr Immortal
- 484 — Namorita
- 495 — Northstar
- 600 — Simon Baz
- 607 — Snowbird
- 610 — Songbird
- 611 — Space Ghost
- 719 — Wonder Man

Não são excluídos automaticamente. Permanecem como candidatos em revisão de prioridade.

## Identidades que permanecem separadas

Não fundir personagens diferentes só por compartilharem codinome, equipe, poderes ou nome de catálogo. Exemplos já confirmados na seleção:

- Ant-Man: Hank Pym (30) e Scott Lang (31) são pessoas diferentes.
- Batman: Bruce Wayne (70) e Terry McGinnis (69) são pessoas diferentes.
- Captain Marvel: Billy Batson (156) e Carol Danvers (157) são pessoas diferentes.
- Firestorm: Jason Rusch (260) e Ronnie Raymond (261) são pessoas diferentes.
- Flash: Jay Garrick (263), Barry Allen (265), Wally West (266) e Bart Allen (267) são pessoas diferentes.
- Black Canary: Laurel Lance (97) e Dinah Drake Lance (98) devem permanecer separados até uma revisão específica de continuidade.
- Spider-Girl (618), Spider-Gwen (619), Spider-Man/Peter Parker (620) e Spider-Woman/Jessica Drew (623) são identidades diferentes.
- Batgirl: Cassandra Cain (66), Stephanie Brown (68) e Barbara Gordon (63) são identidades diferentes.

## Regras para a próxima etapa

1. A seleção deve continuar restrita a personagens existentes na API.
2. Alinhamento `good` é dado de catálogo, não evidência suficiente de heroísmo ou personalidade.
3. Um mesmo indivíduo com vários codinomes recebe um perfil principal, com codinomes/eras registrados como contexto.
4. Continuidades alternativas e personas variáveis ficam documentadas para decisão conjunta antes de criar um perfil único.
5. Personagens em revisão não entram automaticamente no banco de produção.
6. A pesquisa psicológica deve usar evidências narrativas e fontes específicas por continuidade; não inferir traços de poderes, alinhamento ou reputação.
7. Nenhuma alteração no banco de produção, algoritmo ou deploy é autorizada por este documento.

## Contagem de trabalho

- Registros inicialmente selecionados: 163
- Identidades distintas após deduplicação: 160
- Exclusões editoriais recomendadas: 2
- Candidatos provisórios após essas exclusões: 158
- Casos de continuidade/papel heroico em revisão: 9
- Casos de prioridade/reconhecimento em revisão: 11

As listas de revisão são sinalizadores editoriais, não exclusões automáticas. A decisão final de inclusão permanece pendente.

## Segunda triagem — proposta editorial (não definitiva)

Esta etapa propõe um encaminhamento para os 20 casos sinalizados. As recomendações servem para organizar a revisão e não autorizam integração ao quiz.

### A. Continuidade, papel heroico ou identidade

| ID | Personagem | Proposta | Fundamentação/ressalva |
|---:|---|---|---|
| 58 | Azrael | Manter em revisão | O ID 58 da API identifica Michael Lane, não Jean-Paul Valley. Corrigir a identidade usada em qualquer documentação. Papel heroico depende da fase. |
| 233 | Dr Manhattan | Retirar da seleção principal, sujeito a confirmação | Figura moralmente ambígua de Watchmen; não representa de forma estável o recorte de herói convencional. |
| 428 | Man-Thing | Manter em revisão de escopo | Atua como protetor em histórias específicas, mas é personagem atípico e de reconhecimento limitado. |
| 470 | Moon Knight | Retirar da seleção estrita de heróis, sujeito a confirmação | Perfil frequentemente anti-heroico; só reincluir se o escopo aceitar explicitamente anti-heróis. |
| 481 | Namor | Manter em revisão | Alterna entre herói, governante, aliado e antagonista; precisa de uma continuidade delimitada. |
| 613 | Spectre | Manter em revisão | Entidade/hospedeiros e manifestações tornam inadequado um perfil psicológico único sem fixar versão. |
| 724 | X-Man | Retirar da seleção principal, sujeito a confirmação | Nate Grey é uma versão alternativa e menos reconhecível; não confundir com outros personagens chamados X-Man. |
| 356 | Jean Grey | Manter | Perfil principal deve representar Jean Grey; registrar Fênix como fase/manifestação separada, não misturar automaticamente. |
| 403 | Legion | Manter em revisão metodológica | David Haller tem múltiplas personalidades/estados; não atribuir um único perfil sem delimitar a abordagem narrativa. |

### B. Reconhecimento e prioridade

| ID | Personagem | Proposta | Fundamentação/ressalva |
|---:|---|---|---|
| 61 | Banshee | Manter como candidato secundário | Reconhecível no universo X-Men, mas não necessariamente pelo público geral. |
| 169 | Chamber | Retirar da seleção principal, sujeito a confirmação | Reconhecimento restrito e papel mais periférico. |
| 388 | Kilowog | Manter como candidato secundário | Personagem conhecido entre fãs de Lanterna Verde, mas coadjuvante. |
| 475 | Mr Immortal | Retirar da seleção principal, sujeito a confirmação | Baixo reconhecimento fora de leitores específicos dos quadrinhos. |
| 484 | Namorita | Retirar da seleção principal, sujeito a confirmação | Personagem relativamente obscura e com menor presença popular. |
| 495 | Northstar | Manter como candidato secundário | Relevante nos X-Men/Alpha Flight, mas reconhecimento geral limitado. |
| 600 | Simon Baz | Retirar da seleção principal, sujeito a confirmação | Lanterna Verde de reconhecimento mais restrito. |
| 607 | Snowbird | Retirar da seleção principal, sujeito a confirmação | Personagem de nicho, ligada principalmente à Alpha Flight. |
| 610 | Songbird | Manter como candidata secundária | Tem arco heroico consistente, mas reconhecimento popular limitado. |
| 611 | Space Ghost | Retirar da seleção principal, sujeito a confirmação | Personagem reconhecível de animação clássica, mas fora do núcleo de super-heróis de quadrinhos que orienta o catálogo. |
| 719 | Wonder Man | Retirar da seleção principal, sujeito a confirmação | Reconhecimento geral limitado, apesar da relevância nos quadrinhos Marvel. |

### Resumo da proposta

- Manter sem ressalva adicional nesta triagem: Jean Grey (356).
- Manter como candidatos secundários: Banshee (61), Kilowog (388), Northstar (495) e Songbird (610).
- Manter em revisão de continuidade/escopo: Azrael (58), Man-Thing (428), Namor (481), Spectre (613) e Legion (403).
- Propor retirada da seleção principal, aguardando confirmação: Dr Manhattan (233), Moon Knight (470), X-Man (724), Chamber (169), Mr Immortal (475), Namorita (484), Simon Baz (600), Snowbird (607), Space Ghost (611) e Wonder Man (719).

Essas propostas não são exclusões finais. O responsável pelo projeto deve confirmar o recorte de reconhecimento e se aceita ou não anti-heróis/personagens moralmente ambíguos. Até lá, os IDs continuam registrados na pesquisa como pendentes.
