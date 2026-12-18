# Integração do Lote de Heróis 001 — Relatório

## O que foi integrado
A base de perfis narrativos foi ampliada para incluir as 50 identidades selecionadas e pesquisadas no lote 001.

- Perfis antes da integração: 102.
- Identidades do lote: 50.
- IDs já existentes e atualizados como registros de pesquisa pendente: 14.
- Novos IDs adicionados: 36.
- Total resultante: 138 perfis únicos.
- Duplicações de API ID: 0.

## Política de pontuação aplicada
A escala [ESCALA-PONTUACAO-PSICOLOGICA-001.md](./ESCALA-PONTUACAO-PSICOLOGICA-001.md) foi aplicada como critério de entrada. Nenhuma das dez sugestões numéricas do dossiê foi importada como dimensão final: as justificativas atuais ainda não atingem de forma consistente o requisito de recorrência em múltiplos arcos, decisões observáveis e contraprovas.

Todos os 50 perfis do lote foram integrados com:
- `dimensions: {}` — nenhuma característica inventada;
- `continuityStatus: source-review-pending` — continuidade/recorte narrativo precisa de validação antes de pontuar;
- `status: provisional-placeholder-not-comparable` — perfil cadastrado, mas ainda não comparável por evidência;
- fontes e observações de pesquisa preservadas quando disponíveis.

Os perfis existentes fora do lote foram preservados. Os 14 IDs já existentes no lote eram placeholders sem dimensões pontuadas e foram atualizados para o mesmo estado explícito de revisão pendente.

## Interface
Removidas as referências fixas a “102 personagens” na tela inicial e na mensagem de carregamento. A interface já informa a contagem real depois de carregar o catálogo.

## Salvaguardas e testes
Foi adicionado `tests/hero-batch-integration.test.js`, cobrindo:
1. unicidade de IDs;
2. presença de todas as 50 identidades;
3. proibição de importar sugestões provisórias como pontuação final;
4. presença da referência à escala e do estado de integração.

O adaptador narrativo existente já mantém dimensões ausentes fora da comparação e informa cobertura; nenhuma alteração no algoritmo de afinidade foi necessária nesta integração.

## Limitações restantes
- Os 50 perfis ainda não estão prontos para compatibilidade baseada em evidências; entram como registros de descoberta sem dimensões pontuadas.
- A continuidade de cada personagem deve ser validada individualmente.
- A próxima fase é recalibrar as dez sugestões e pesquisar os outros perfis com a escala; só então dimensões validadas devem ser inseridas.
- O worker e o algoritmo de ranking não foram alterados nesta etapa.

## Arquivos alterados
- `public/data/narrative-profiles.json`
- `public/index.html`
- `tests/hero-batch-integration.test.js`
