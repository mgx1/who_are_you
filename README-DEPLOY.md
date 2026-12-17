# WHO ARE YOU? — versão web para computador e celular

Este projeto foi preparado para hospedagem online. Depois de publicado, qualquer pessoa poderá abrir o endereço HTTPS no navegador do celular ou computador, sem instalar aplicativo e sem executar localhost.

## Base completa de personagens

O quiz apresenta **50 perguntas** e carrega o catálogo completo de **731 personagens** do projeto comunitário `akabab/superhero-api`, por meio do arquivo `all.json`. O servidor mantém uma cópia em memória por 24 horas e entrega os dados ao navegador pelo endpoint `/api/characters/catalog`.

A API oficial `superheroapi.com` documenta consulta por ID e busca por nome, mas não documenta um endpoint de listagem integral. Por isso, o catálogo de 731 personagens é obtido do dataset público complementar `akabab/superhero-api` (GitHub Pages / jsDelivr). Os atributos de poder e alinhamento disponíveis no dataset são convertidos em dimensões lúdicas de personalidade para o cálculo do quiz; isso não representa uma avaliação psicológica.

Fontes:
- https://www.superheroapi.com/
- https://github.com/akabab/superhero-api
- https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json

## Publicar gratuitamente no Render

1. Crie uma conta em https://render.com/.
2. Crie um repositório no GitHub e envie todos os arquivos desta pasta (incluindo `render.yaml`). Não envie arquivo `.env` nem tokens.
3. No Render, escolha **New + → Blueprint** e conecte o repositório.
4. O Render reconhecerá `render.yaml` e criará o serviço.
5. Aguarde o deploy e abra o endereço `https://...onrender.com` gerado pelo Render.

## Revisão do questionário e simulação

As 50 perguntas usam quatro alternativas cada. As perguntas 11 a 50 receberam pontuações secundárias específicas para diferenciar melhor os oito traços, evitando que quase todas as respostas repitam exatamente os mesmos quatro perfis. A comparação percorre todos os registros carregados, não uma shortlist fixa.

Para simular a distribuição usando o catálogo real, inicie o servidor com `npm start` e, em outro terminal, execute `npm run simulate`. O script busca `/api/characters/catalog`, exige pelo menos 731 registros e roda 50.000 combinações aleatórias (ajustável por `SIM_RUNS`). A simulação mede a frequência de cada personagem como resultado em respostas aleatórias; não é uma previsão de comportamento de usuários reais.

## Observações

- O app é responsivo e abre no navegador do Android, iPhone, tablet e computador.
- Não precisa instalar APK, programa ou Node.js no aparelho de quem joga.
- O servidor usa Node.js hospedado no Render; isso não é instalado no celular/computador do visitante.
- O catálogo completo e as imagens precisam de conexão com a internet no servidor. O navegador do jogador conversa apenas com o próprio site.
- O plano gratuito do Render pode colocar o serviço em repouso após inatividade; a primeira abertura depois disso pode demorar.
- Se o catálogo externo estiver temporariamente indisponível ou vier incompleto, o quiz bloqueia o início e pede para tentar novamente. Ele não troca silenciosamente para uma lista reduzida.
