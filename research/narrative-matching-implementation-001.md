# Implementação do matching narrativo — 001

**Branch:** `research/narrative-matching-implementation-001`  
**Base:** `research/matching-coverage-policy-001`  
**Status:** implementação em branch de pesquisa; ainda não publicada.

## O que mudou

1. O runtime deixou de criar os oito traços com powerstats e alinhamento moral.
2. Foi criado `public/data/narrative-profiles.json`, derivado dos dossiês 004–011: 400 registros, IDs únicos.
3. O adaptador `public/narrative-matching.js` transforma dossiês em perfis de runtime e compara apenas dimensões com nota numérica, justificativa, fonte e confiança acima de `very-low`.
4. O ranking exige pelo menos três dimensões válidas em comum.
5. A distância usa erro absoluto médio ponderado pelas dimensões (L1), com pesos de confiança e nível de evidência. Essa métrica reduz a influência desproporcional de um único traço extremo. A afinidade é convertida por `100 * exp(-0.5 * (MAE / 25)^2)`.
6. Cobertura (por exemplo, 3/8) e peso médio da evidência são exibidos separadamente. Ausência de dados não recebe nota neutra e não entra no denominador.
7. A tela apresenta justificativas e links de fontes para as dimensões comparadas. O percentual é descrito como afinidade estimada, não probabilidade.
8. O simulador agora usa o mesmo adaptador e dataset do runtime.
9. Foi adicionado `npm test` com testes unitários e de integridade do dataset.

## Cobertura disponível nesta versão

| Origem | Registros |
|---|---:|
| Dossiês 004–011 | 400 |
| Perfis com 3+ dimensões e continuidade delimitada | 75 |
| Perfis com 3+ dimensões, mas continuidade pendente | 9 |
| Perfis com menos de 3 dimensões | 316 |

Os quatro patches recentes em Adam Strange, Animal Man, Cable e Captain Atom foram preservados com uma dimensão cada. Eles não entram no ranking até que existam pelo menos duas dimensões adicionais válidas. Não foram preenchidos artificialmente. Nove casos com continuidade ainda não delimitada (Krypto, Kylo Ren, Legion, Leonardo, Man-Thing, Medusa, Meltdown, Michelangelo e Mimic) também permanecem nos dossiês, mas são mantidos fora do ranking até a revisão metodológica conjunta.

## Pesos operacionais

- Confiança: high = 1; medium = 0,75; low = 0,5; very-low = 0,25.
- Evidência: L1 = 1; L2 = 0,8; L3 = 0,55; L2/L3 = 0,65.
- Peso da dimensão = confiança × nível de evidência.
- Dimensões `very-low`, placeholders, sem justificativa ou sem fonte são excluídas.

Esses pesos e a escala 25 são parâmetros metodológicos iniciais, não probabilidades estatísticas. Foram comparadas distâncias L2, L1 e similaridade cosseno em 10.000 respostas aleatórias: L1 reduziu a concentração dos três resultados mais frequentes de aproximadamente 53,8% para 40,8%, sem descartar a magnitude absoluta dos traços como faria o cosseno. A simulação final de 50.000 respostas com L1 encontrou 50 vencedores distintos; os três mais frequentes concentraram 41,26% (Maya Herrera 17,17%, Klaw 15,50%, Leech 8,59%). Afinidade estimada: P10 72,0; mediana 83,5; P90 91,7. Essa simulação usa alternativas uniformemente aleatórias e não representa a distribuição real de respostas humanas. A versão atual adota L1 como compromisso inicial; ainda precisa de validação com respostas humanas e revisão dos perfis antes de qualquer publicação.

## Limitações conhecidas

- Os 75 perfis elegíveis são estimativas narrativas de pesquisa, todas com confiança baixa e nível de evidência L2/L3 no conjunto atual. Portanto, a ponderação de confiança ainda não diferencia os perfis nesta amostra.
- Embora o adaptador aceite cobertura parcial, os 75 perfis atualmente elegíveis têm 8/8 dimensões válidas. Os outros 316 têm zero dimensões válidas; quatro têm apenas uma. A cobertura parcial ainda não foi exercitada com perfis reais do dataset. O UI informa continuidade, status, justificativa e fontes para não ocultar essas limitações.
- O lote 004 ainda não tem notas dimensionais válidas.
- Os perfis dos quatro patches recentes permanecem abaixo da cobertura mínima.
- A implementação não resolve automaticamente identidades ou continuidades ambíguas; cada dossiê permanece separado por ID e continuidade registrada.
- O limiar de três dimensões e a escala de conversão da distância devem ser avaliados com testes de sensibilidade.

## Testes e prévia local

- GitHub Actions: 11/11 testes automatizados passaram.
- Simulação offline de 50.000 respostas: concluída com 50 personagens vencedores distintos; concentração dos três primeiros em 41,26%.
- Smoke test com `wrangler dev --local`: passou; a prévia local serviu a página inicial e o arquivo com 400 dossiês.
- `npm install`: 0 vulnerabilidades reportadas após atualizar Wrangler para 4.176.0.
- Comandos: `npm test` e `npm run simulate`.
- O smoke test é uma prévia efêmera dentro do GitHub Actions, não um endereço público permanente.

## Segurança de publicação

Nenhuma alteração foi feita em `main`. Nenhum merge ou deploy foi executado. Esta branch está destinada à revisão e teste antes de qualquer publicação.
