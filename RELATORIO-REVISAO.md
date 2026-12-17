# WHO ARE YOU? — Relatório de revisão do cálculo

## Correções aplicadas nesta revisão

1. Removido o piso artificial de 70% e o teto artificial de 99% da compatibilidade.
2. O índice agora usa distância média entre o perfil estimado pelas respostas e o perfil aproximado do personagem, convertida por uma curva exponencial. O número é apresentado como **similaridade estimada**, não como probabilidade real.
3. Os oito traços exibidos na tela agora usam uma transformação logística para permanecer entre 0% e 100%; antes, valores padronizados podiam gerar barras acima de 100% ou abaixo de zero.
4. Valores ausentes/nulos de powerstats agora são tratados como desconhecidos (valor neutro 50), em vez de serem interpretados como zero.
5. Desempates recebem ordenação estável pelo nome do personagem.

## Simulação executada

- 100.000 respostas sintéticas.
- Cada uma das 50 perguntas recebeu uma alternativa aleatória, com probabilidade igual entre as quatro alternativas.
- A simulação foi feita sobre os 16 personagens locais de fallback presentes no projeto, não sobre o catálogo externo de 731 personagens.
- Média do índice do primeiro colocado: aproximadamente 63%.
- Faixa observada nesta rodada: aproximadamente 5% a 94%.

Distribuição de vencedores nesta amostra aleatória:

| Personagem | Frequência |
|---|---:|
| Homem-Aranha | 28,99% |
| Loki | 20,76% |
| Shuri | 19,23% |
| Darth Vader | 8,93% |
| Batman | 7,13% |
| Kratos | 3,46% |
| Coringa | 2,62% |
| Gojo Satoru | 2,48% |
| Geralt de Rívia | 2,27% |
| Doutor Destino | 2,07% |
| Madara Uchiha | 1,07% |
| Superman | 0,66% |
| Sukuna | 0,24% |
| Optimus Prime | 0,08% |
| Itachi Uchiha | 0,02% |
| Mulher-Maravilha | 0,00% |

## Limitação importante ainda identificada

Embora existam 50 enunciados, 40 perguntas (da 11 à 50) reutilizam exatamente o mesmo padrão de pontuação das quatro alternativas. Isso faz o questionário medir repetidamente quatro arquétipos amplos e reduz a capacidade de distinguir nuances entre os oito traços. A simulação mostra o efeito: três personagens concentram cerca de 69% dos resultados aleatórios no conjunto local.

Não alterei arbitrariamente esses pesos nesta revisão porque isso poderia associar respostas a traços que elas não medem semanticamente. A correção adequada é uma revisão editorial/psicométrica das alternativas das perguntas 11–50, criando mapas de pontuação distintos e equilibrados, e então repetir a simulação.

## Limites da interpretação

A SuperHero API fornece powerstats e alinhamento, não traços psicológicos validados. Portanto, inteligência, força, velocidade, resistência, poder, combate e alinhamento são usados como proxies narrativos para construir perfis aproximados. O resultado é entretenimento e similaridade heurística, não diagnóstico, avaliação psicológica nem probabilidade estatística.
