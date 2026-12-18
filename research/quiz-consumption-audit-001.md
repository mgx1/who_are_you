# Auditoria de consumo de perfis — WHO ARE YOU?

## Escopo
Auditoria estática da implementação publicada em `main`, comparada com a estrutura dos dossiês de pesquisa e a branch `research/integrate-evidence-patches-001`. Objetivo: verificar se o quiz consome `detailedPass`, respeita placeholders e confiança, e como calcula o resultado.

**Conclusão:** a implementação atual do quiz **não consome os perfis narrativos pesquisados**. Os quatro patches integrados em pesquisa não alteram os resultados do site. O runtime ainda gera perfis automaticamente a partir de powerstats e alinhamento moral do catálogo.

## Como o quiz funciona hoje

### Entrada de dados
1. O navegador solicita `GET /api/characters/catalog`.
2. O endpoint devolve os personagens e campos do dataset externo: ID, nome, editora, alinhamento, powerstats, biografia, trabalho, conexões e imagem.
3. O navegador transforma cada registro com `apiToProfile(c)`, que chama `profileFromStats(c)`.
4. Não há leitura dos arquivos `pilot-hybrid-continuous-*.json`, `evidence-expansion-*.json` nem do campo `detailedPass`.

### Como são fabricadas as oito dimensões atuais
- Estratégia: inteligência + combate.
- Coragem: força + resistência + combate.
- Ambição: poder + força + inteligência.
- Empatia: alinhamento good/bad/neutral.
- Independência: velocidade + poder + combate.
- Controle: inteligência + combate + resistência.
- Lealdade: alinhamento good/bad/neutral.
- Justiça: alinhamento good/bad/neutral.

Essas fórmulas usam atributos de poder e alinhamento como proxies de personalidade. Isso contraria o método narrativo definido para o projeto, que proíbe inferir personalidade por poder, profissão, reputação ou alinhamento.

### Como a confiança é calculada
O código usa `confidence = 0.25 + (known / 6) * 0.75`, em que `known` é a quantidade de seis powerstats presentes. Depois multiplica a similaridade pelo valor de confiança. Portanto, a confiança atual mede apenas a completude de powerstats; não lê confiança narrativa, nível L1/L2/L3, fontes ou número de dimensões sustentadas.

Campos de powerstats ausentes são substituídos por 50 na construção do vetor. Isso é diferente de um placeholder narrativo explícito: o sistema não sabe que um 50 significa “desconhecido” e pode comparar esse valor como se fosse uma característica do personagem.

### Como o resultado é escolhido
O quiz calcula um vetor de oito dimensões a partir das respostas do usuário, calcula a distância para todos os personagens carregados e escolhe a maior similaridade ajustada pela confiança baseada em powerstats. A porcentagem exibida é uma pontuação de similaridade do algoritmo, não uma probabilidade estatística de que o usuário “seja” aquele personagem.

A tela de resultado também descreve os atributos como interpretação automatizada de inteligência, força, velocidade, resistência, poder, combate e alinhamento moral. Ela não apresenta justificativas narrativas nem fontes editoriais.

## Verificações estáticas realizadas

| Verificação | Resultado |
|---|---|
| Dimensões do questionário | 8 |
| Perguntas | 50 |
| Alternativas | 200 (4 por pergunta) |
| Referências a `detailedPass` no runtime examinado | 0 |
| Referências a arquivos de pesquisa no runtime examinado | 0 |
| Construção de perfil por powerstats/alinhamento | Presente |
| Endpoint de perfis narrativos | Não encontrado |
| Regra de exclusão/penalização de placeholders narrativos | Não encontrada |
| Testes automatizados dedicados | Não há script de teste no package.json examinado |

Arquivos de runtime verificados: `public/index.html`, `public/quiz-data.js`, `src/index.js`, `server.js`, `package.json` e `scripts/simulate-catalog.mjs`.

O simulador também cria vetores por powerstats/alinhamento e não lê os dossiês narrativos; portanto, seus resultados não validam a integração dos perfis de pesquisa.

## Impacto nos quatro patches de pesquisa

Os patches em Adam Strange (coragem 78), Animal Man (empatia 78), Cable (coragem 86) e Captain Atom (coragem 78) estão corretamente armazenados no JSON de pesquisa, com fonte, justificativa e confiança baixa. Porém, **nenhum deles chega ao vetor consumido pelo quiz**. No site atual, esses personagens continuam recebendo valores calculados a partir do catálogo externo.

A dimensão de Dick Grayson (independência 82) permanece adiada no dossiê por conflito de recorte/continuidade e não deve ser aplicada automaticamente.

## Bloqueios antes de integrar o método narrativo ao quiz

1. **Definir contrato de dados.** O perfil usado pelo front-end deve receber ID, nome, continuidade, oito dimensões, metadados de evidência, confiança por dimensão, fontes e status de placeholder.
2. **Substituir a fonte de personalidade.** O vetor não pode continuar sendo produzido a partir de powerstats, alinhamento, profissão ou reputação. Esses dados podem continuar disponíveis apenas como informações descritivas não usadas no matching.
3. **Tratar placeholders como desconhecidos.** Um valor 50 marcado como placeholder não pode ser comparado como nota factual. O cálculo deve considerar somente dimensões com evidência, com cobertura mínima e regra explícita para dados insuficientes.
4. **Definir cobertura mínima e fallback.** A cobertura narrativa atual é parcial. Se o sistema exigir quatro ou mais dimensões válidas para ranqueamento, a maioria do catálogo não terá perfil elegível ainda. É necessário decidir se o quiz limita o matching aos perfis com evidência suficiente, amplia a pesquisa ou apresenta “dados insuficientes” em vez de fabricar notas.
5. **Separar confiança por dimensão da confiança geral.** Não usar completude de powerstats como confiança psicológica. A política deve considerar evidência e confiança de cada dimensão individualmente.
6. **Revisar a porcentagem exibida.** Rotular como similaridade/afinidade do algoritmo, sem sugerir probabilidade psicológica ou científica.
7. **Criar testes automatizados.** Cobrir dados válidos, dimensões ausentes, placeholders, confiança baixa, identidades/continuidades, IDs duplicados, ranking com cobertura parcial e regressão dos quatro patches.
8. **Atualizar o simulador.** A simulação precisa usar o mesmo adaptador de dados narrativos do runtime, ou deixar claro que é apenas um teste do modelo antigo.

## Testes de aceitação necessários para a futura integração
- Os quatro perfis patched carregam exatamente os valores e fontes registrados nos dossiês.
- Um campo placeholder 50 é marcado como desconhecido e nunca participa do matching como evidência.
- O perfil de Dick Grayson permanece sem o patch enquanto a continuidade não for resolvida.
- Um personagem com menos que a cobertura mínima não recebe um resultado apresentado como personalidade validada.
- Nenhum powerstat ou alinhamento altera as oito dimensões do matching.
- O runtime e o simulador usam o mesmo contrato e a mesma regra de elegibilidade.
- Os 50 registros do lote 010 permanecem estruturalmente completos, mas os placeholders não são tratados como notas verdadeiras.

## Observação de documentação
Há divergência de contagem nos documentos: `README-DEPLOY.md` descreve 731 personagens; `README-CLOUDFLARE.md` menciona 563; o worker exige IDs únicos e presença do ID 731, com mínimo de 500 registros. O contrato real de catálogo deve ser padronizado antes da integração.

## Resultado desta auditoria
**Auditoria concluída; nenhuma alteração no código do quiz.** Foi criada somente documentação de auditoria na branch de pesquisa. Nenhum merge, alteração em produção ou deploy foi executado.
