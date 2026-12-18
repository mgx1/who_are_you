# Política proposta de cobertura narrativa e matching parcial

**Status:** proposta metodológica para revisão; ainda não implementada no runtime.  
**Base:** `research/quiz-consumption-audit-001`  
**Objetivo:** permitir que o quiz compare perfis com evidência parcial sem transformar placeholders em traços de personalidade.

## 1. Decisão central

Adotar **matching parcial com mínimo de 3 dimensões válidas em comum** entre o vetor de respostas do usuário e o perfil do personagem.

O mínimo de três dimensões é um limiar operacional inicial, não uma afirmação científica. Deve ser validado em testes de sensibilidade antes de ser tratado como definitivo.

- 3 ou mais dimensões válidas em comum: o personagem pode entrar no ranking, com cobertura e confiança visíveis.
- 0 a 2 dimensões válidas em comum: não ranquear; marcar como **dados insuficientes**.
- Não completar dimensões ausentes com 50, média, zero ou qualquer valor presumido.
- Um placeholder numérico 50 continua sendo desconhecido quando marcado como placeholder.

## 2. O que conta como dimensão válida

Uma dimensão só participa se:
1. tiver uma pontuação numérica explícita no perfil;
2. não estiver marcada como placeholder, desconhecida ou não aplicável;
3. tiver uma justificativa/evidência associada;
4. estiver vinculada à identidade e continuidade corretas do personagem;
5. tiver metadados de confiança/evidência disponíveis.

Uma nota sem fonte ou justificativa rastreável não se torna válida apenas por ser numérica. Perfis com múltiplas continuidades, versões ou identidades não devem herdar notas entre si sem decisão metodológica documentada.

## 3. Cálculo do matching parcial

Para cada personagem, considerar apenas o conjunto de dimensões válidas em comum com as respostas do usuário.

Usar uma distância quadrática média ponderada:

`D = sqrt( sum(w_i * (u_i - p_i)^2) / sum(w_i) )`

Onde:
- `u_i`: resposta agregada do usuário na dimensão;
- `p_i`: pontuação narrativa do personagem;
- `w_i`: peso de confiança/evidência daquela dimensão, entre 0 e 1;
- o conjunto de `i` contém somente dimensões válidas em comum.

Converter a distância em afinidade por uma função monotônica calibrável. A fórmula exata de conversão e os parâmetros devem ser definidos após testes com perfis de referência; não reutilizar automaticamente a fórmula antiga sem validação.

**Importante:** não normalizar usando as oito dimensões quando algumas estão ausentes. O denominador deve ser a soma dos pesos das dimensões efetivamente comparadas. Não atribuir penalidade ou bônus por ausência de dados: ausência reduz cobertura, não indica semelhança nem diferença.

## 4. Confiança e cobertura devem ser separadas

Exibir dois indicadores distintos:

- **Cobertura:** quantidade de dimensões comparadas sobre oito (por exemplo, 3/8).
- **Confiança da evidência:** resumo dos pesos/confianças das dimensões efetivamente comparadas.

Não fundir os dois em uma única porcentagem. Um perfil pode ter três dimensões bem sustentadas (baixa cobertura, evidência forte) ou oito dimensões frágeis (alta cobertura, evidência fraca).

A confiança deve vir dos metadados narrativos por dimensão. Completude de powerstats, alinhamento moral, profissão, reputação ou quantidade de campos preenchidos não pode afetá-la.

## 5. Apresentação dos resultados

- Chamar a porcentagem de **afinidade estimada** ou **similaridade do algoritmo**.
- Não usar “probabilidade”, “chance de ser” ou linguagem de diagnóstico psicológico.
- Mostrar a cobertura em cada resultado (ex.: “3 de 8 dimensões comparadas”).
- Permitir consultar quais dimensões foram usadas e as respectivas justificativas/fontes.
- Quando houver menos de três dimensões válidas, explicar que o personagem ainda não tem evidência narrativa suficiente para comparação.
- Não esconder que dois personagens podem ter cobertura muito diferente.

## 6. Regras de exclusão e integridade

- Placeholders (inclusive 50) são ignorados no matching.
- Campos ausentes permanecem ausentes; não imputar valores.
- Powerstats e alinhamento podem continuar no catálogo para descrição do personagem, mas não entram no vetor de personalidade, na confiança nem na afinidade.
- Não transferir evidências entre versões/continuidades sem registro explícito.
- Personagens artificiais, não humanos, entidades abstratas ou figuras reais interpretadas como personagens permanecem sujeitos aos critérios de comparabilidade já definidos; esta política de cobertura não resolve esses casos por si só.

## 7. Testes de aceitação

1. Perfil com 8 dimensões válidas pode ser comparado e exibe cobertura 8/8.
2. Perfil com 3 dimensões válidas pode ser comparado e exibe cobertura 3/8.
3. Perfil com 2 dimensões válidas não aparece no ranking e recebe estado “dados insuficientes”.
4. Placeholder 50 não altera distância, afinidade ou confiança.
5. Alterar powerstats/alinhamento sem alterar evidência narrativa não altera o ranking.
6. Aumentar ou reduzir a confiança de uma dimensão afeta apenas o peso daquela dimensão e a indicação de confiança.
7. Evidência de uma continuidade não aparece em outra identidade/versão por associação automática.
8. O cálculo com dados ausentes usa apenas as dimensões em comum e não preenche lacunas.
9. Runtime e simulador usam o mesmo adaptador e a mesma regra de elegibilidade.
10. A interface não apresenta afinidade como probabilidade psicológica.

## 8. Validação antes de implementar

Antes de ligar esta regra ao quiz:
- testar limiares de 2, 3 e 4 dimensões e comparar estabilidade dos rankings;
- testar perfis com cobertura 3/8, 4/8 e 8/8;
- verificar se uma única dimensão com confiança alta domina indevidamente o resultado;
- definir a conversão final de distância em afinidade com exemplos controlados;
- confirmar o esquema real dos metadados de confiança em cada dossiê;
- resolver a padronização do catálogo e as regras de identidade/continuidade.

## 9. Escopo desta entrega

Esta branch registra a política proposta. **Nenhum código do quiz foi alterado, nenhum merge foi feito e nenhum deploy foi executado.** A política ainda precisa ser aprovada/ajustada antes da implementação do algoritmo.
