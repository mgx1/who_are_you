# Ranking equilibrado dos 400 personagens — 001

**Branch:** `research/all-400-balanced-ranking-001`  
**Base:** `research/narrative-matching-implementation-001`  
**Status:** implementação em branch de pesquisa; não publicada.

## Objetivo

Permitir que todos os 400 personagens dos dossiês participem do ranking sem inventar notas para dimensões ausentes, sem excluir continuidades pendentes e sem permitir que uma única dimensão parcial produza uma afinidade artificialmente extrema.

## Regra aplicada

1. Todos os 400 dossiês são carregados e enviados ao ranking, independentemente da quantidade de dimensões válidas ou do status de continuidade.
2. Só entram no cálculo direto dimensões com nota explícita, justificativa, fonte e confiança utilizável. Placeholders e campos ausentes continuam desconhecidos.
3. A afinidade bruta é calculada pela distância absoluta média ponderada, somente nas dimensões observadas.
4. Para reduzir o efeito de cobertura parcial, a afinidade bruta é aproximada de uma referência neutra calculada pela média das afinidades brutas dos perfis com pelo menos três dimensões comparáveis para a mesma resposta.
5. A força dessa aproximação depende da cobertura observada: cobertura 8/8 preserva a afinidade bruta; cobertura 1/8 só pode deslocar a nota em um oitavo da distância até a referência; cobertura 0/8 recebe a referência, sem nota inventada.
6. Cobertura e confiança da evidência permanecem indicadores separados. Cobertura não é somada como bônus nem subtraída como penalidade.
7. Em empate, a evidência disponível e a cobertura servem apenas como desempate.
8. Identidades e continuidades com revisão pendente permanecem no conjunto, com o status do dossiê apresentado no resultado.

## Por que essa regra

Um personagem com uma única dimensão excelente não deve ganhar 100% por ter acertado justamente a única informação conhecida. Também não deve receber zero por sete campos desconhecidos. O ajuste aproxima esse resultado do comportamento médio dos perfis com base suficiente, limitando a influência de evidência parcial. Perfis sem qualquer dimensão não recebem uma personalidade fictícia: permanecem no ranking com a referência neutra calculada para aquela rodada.

A referência é dependente das respostas da pessoa, não uma constante escolhida para favorecer determinado personagem. Ela é calculada no próprio conjunto de perfis comparáveis daquela execução.

## Testes previstos

- Os 400 IDs são únicos e todos aparecem no ranking.
- Perfis sem evidência recebem a referência neutra e mantêm zero dimensões comparadas.
- Perfis com 1–2 dimensões permanecem no ranking, mas sua afinidade é fortemente regularizada pela cobertura.
- Placeholders continuam excluídos do cálculo direto.
- Mudanças em powerstats e alinhamento não afetam o ranking.
- Continuidades pendentes não são eliminadas.
- O simulador usa o mesmo adaptador e exige 400 resultados em cada rodada.

## Limitações

A referência neutra é uma estimativa empírica do conjunto atual, não uma probabilidade científica. A simulação com alternativas uniformes é um teste de estabilidade do algoritmo, não substitui respostas humanas. A qualidade dos resultados ainda depende da revisão dos dossiês e da ampliação de evidências narrativas. A presença dos 400 no ranking garante participação matemática, não garante a mesma confiança para todos.

## Publicação

Nenhuma alteração foi feita em `main`. Nenhum merge ou deploy foi executado. Esta branch deve passar por testes e revisão antes de qualquer publicação.
