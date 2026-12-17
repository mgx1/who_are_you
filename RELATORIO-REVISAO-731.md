# WHO ARE YOU? — revisão do questionário e catálogo completo

## Escopo desta versão

- 50 perguntas e 4 alternativas por pergunta (200 alternativas no total).
- 8 dimensões de resposta: estratégia, coragem, ambição, empatia, independência, controle, lealdade e justiça.
- Pontuações secundárias específicas nas perguntas 11–50, para reduzir a repetição do mesmo padrão de quatro arquétipos.
- Comparação do resultado com todos os registros recebidos no catálogo; não existe mais uma lista local de 16 personagens como fallback.
- O carregamento só é aceito com pelo menos 731 registros. Se a fonte externa falhar ou vier incompleta, o quiz bloqueia o início e pede nova tentativa.
- O resultado informa quantos personagens foram comparados.

## Verificações executadas

1. Validação estática: exatamente 50 perguntas, 4 alternativas por pergunta, 8 dimensões e nenhuma chave de pontuação inválida.
2. Distribuição das dimensões nas 200 alternativas: estratégia 75, coragem 75, ambição 75, empatia 74, independência 72, controle 73, lealdade 74 e justiça 61 atribuições. A distribuição ficou muito mais equilibrada que o modelo repetido anterior.
3. Monte Carlo de 50.000 respostas aleatórias: as médias dos oito traços ficaram entre 49,6% e 50,0%, com desvios entre 20,8 e 20,9 pontos. Isso verifica a normalização das dimensões; não representa a distribuição real de pessoas.
4. Teste de integração do script de simulação com um catálogo sintético de 731 registros: confirmou o carregamento, a classificação de todos os registros e a execução do fluxo de simulação. Esse teste sintético não deve ser interpretado como medição da distribuição real dos 731 personagens.

## Simulação com o catálogo real

O script `npm run simulate` busca o endpoint `/api/characters/catalog`, exige pelo menos 731 registros e executa 50.000 combinações aleatórias por padrão. Deve ser executado com o servidor iniciado. Ele informa a frequência com que cada personagem vence sob respostas aleatórias.

**Limitação desta revisão:** o ambiente de desenvolvimento não conseguiu resolver o domínio externo do catálogo durante a revisão. Portanto, não foi possível obter a distribuição real de vencedores entre os 731 personagens nesta sessão. O pacote está preparado para realizar essa simulação quando o servidor publicado tiver acesso ao catálogo.

## Interpretação

Os valores apresentados no resultado são índices heurísticos de similaridade, não probabilidades de a pessoa ser determinado personagem. Os powerstats descrevem capacidades e o alinhamento é uma classificação narrativa; nenhum deles é uma medida psicológica. O quiz é um entretenimento comparativo.
