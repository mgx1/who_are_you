# Revisão contínua — lote 003 (50 dossiês)

## Resultado

- 50 dossiês de segunda análise concluídos. Todos os 50 já constavam como revisados-sem-pontuação na auditoria global inicial; este lote aprofundou a busca narrativa e reavaliou esses casos.
- 4 personagens receberam sugestões de dimensão após a segunda análise.
- 9 valores são sugestões editoriais, ainda não integradas.
- 46 perfis permaneceram sem nota nova, mantendo a decisão anterior por insuficiência de evidência, ambiguidade ou inadequação do instrumento.

## Sugestões propostas

- **Aqualad (Garth)** — independencia: 82 (L2); justica: 84 (L2). O registro é Garth, não Jackson Hyde. Independência está ligada à passagem de parceiro para herói próprio; justiça é caracterização editorial explícita, não inferida dos poderes.
- **Batgirl IV (Cassandra Cain)** — independencia: 88 (L1); justica: 82 (L2); empatia: 84 (L1). Independência vem da ruptura com controle abusivo; empatia está ligada à decisão específica de libertar a criatura. Não inferir coragem de habilidade marcial.
- **Batgirl VI (Stephanie Brown)** — independencia: 86 (L1); justica: 82 (L1). A evidência se liga à decisão de se opor ao crime do pai e procurar responsabilização; não generalizar para todas as relações familiares.
- **Batwoman V (Kate Kane)** — independencia: 86 (L1); justica: 84 (L2). Independência se apoia numa decisão específica em West Point; justiça vem da caracterização oficial. Não usar treinamento ou combate como proxy.

## Casos de identidade e continuidade

- **Warren Worthington (Angel/Archangel):** os IDs 24 e 40 representam o mesmo personagem em codinomes/fases diferentes. Este lote avaliou apenas Angel (ID 24), sem criar nota duplicada para Archangel (ID 40).
- **Aqualad:** ID 37 é Garth, não Jackson Hyde/Kaldur'ahm.
- **Batgirl:** ID 66 é Cassandra Cain; ID 68 é Stephanie Brown. Ambas são distintas de Barbara Gordon (ID 63), já revisada.
- **Batwoman:** ID 73 é Kate Kane, não Ryan Wilder da série televisiva.
- **Azrael:** ID 58 é Michael Washington Lane, não Jean-Paul Valley.
- **Atom:** ID 53 é Ray Palmer; o manto foi usado por outras pessoas.
- **Ares:** o ID 43 corresponde à Marvel, não ao Ares da DC.
- **Atlas:** ID 48 é Erik Josten (Marvel); ID 49 é uma entrada DC cuja identidade ainda precisa de confirmação.

## Distribuição dos motivos para manter null

- insufficient_narrative_evidence: 25
- adaptation_mismatch: 3
- not_comparable_to_current_instrument: 8
- continuity_ambiguity: 7
- identity_shared_alias: 1
- suggestion: 4
- identity_ambiguity: 2

## Fontes e método

Fontes oficiais de DC e Marvel foram usadas quando disponíveis. Fontes de identidade/metadados foram separadas das fontes narrativas. Nenhuma informação de powerstats ou alinhamento foi usada para gerar notas.

- L1: ação/decisão específica narrada.
- L2: caracterização editorial explícita e continuidade identificada.
- L3: inferência editorial controlada. Nenhuma inferência L3 foi usada para preencher lacunas neste lote.
- null significa desconhecido, nunca nota neutra.

## Contagem correta do catálogo

A versão akabab/superhero-api@0.3.0/api/all.json contém 563 registros únicos, com IDs até 731. O ID 731 é o maior identificador, não a quantidade de personagens.

## Status de produção

Pesquisa em branch separada. Não altera main, banco de produção, ranking, algoritmo ou Worker. Não há merge nem deploy.

## Relação com a auditoria inicial

Os 50 IDs deste lote foram encontrados no campo `reviewedButNotScored` do banco global anterior. Portanto, não representam 50 novos personagens fora da auditoria de 563: são 50 reavaliações mais profundas. Quatro casos passaram a ter sugestões editoriais após a localização de evidência narrativa adicional; os outros 46 permaneceram sem nota.
