# WHO ARE YOU? — versão web para computador e celular

Este projeto foi preparado para hospedagem online. Depois de publicado, qualquer pessoa poderá abrir o endereço HTTPS no navegador do celular ou computador, sem instalar aplicativo e sem executar localhost.

## Base completa de personagens

O quiz apresenta **50 perguntas** e carrega o catálogo completo de **731 personagens** do projeto comunitário `akabab/superhero-api`, por meio do arquivo `all.json`. O servidor mantém uma cópia em memória por 24 horas e entrega os dados ao navegador pelo endpoint `/api/characters/catalog`.

A API oficial `superheroapi.com` documenta consulta por ID e busca por nome, mas não documenta um endpoint de listagem integral. Por isso, o catálogo de identificação e imagens é obtido do dataset público complementar `akabab/superhero-api` (GitHub Pages / jsDelivr). **Powerstats e alinhamento não participam do cálculo de personalidade.** O quiz usa exclusivamente os dossiês narrativos versionados em `public/data/narrative-profiles.json` e o adaptador `public/narrative-matching.js`.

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

As 50 perguntas usam quatro alternativas cada. As perguntas 11 a 50 receberam pontuações secundárias específicas para diferenciar melhor os oito traços, evitando que quase todas as respostas repitam exatamente os mesmos quatro perfis. O matching usa somente perfis com pelo menos três dimensões narrativas válidas em comum. Na versão atual, os dossiês 004–011 reúnem 400 registros, dos quais 75 atingem o limiar após deixar nove casos com continuidade pendente fora do ranking. Placeholders e dimensões sem fonte/justificativa são tratados como desconhecidos, não como nota 50. A afinidade é uma estimativa do algoritmo, não uma probabilidade.

Execute `npm test` para validar o adaptador e o dataset. Para simular a distribuição, execute `npm run simulate` com `CATALOG_URL` apontando para `/api/characters/catalog`. O script usa o mesmo dataset e o mesmo adaptador narrativo do runtime, e roda 50.000 combinações aleatórias (ajustável por `SIM_RUNS`). A simulação mede a frequência de cada personagem como resultado em respostas aleatórias; não é uma previsão de comportamento de usuários reais.

## Observações

- O app é responsivo e abre no navegador do Android, iPhone, tablet e computador.
- Não precisa instalar APK, programa ou Node.js no aparelho de quem joga.
- O servidor usa Node.js hospedado no Render; isso não é instalado no celular/computador do visitante.
- O catálogo completo e as imagens precisam de conexão com a internet no servidor. O navegador do jogador conversa apenas com o próprio site.
- O plano gratuito do Render pode colocar o serviço em repouso após inatividade; a primeira abertura depois disso pode demorar.
- Se o catálogo externo estiver temporariamente indisponível ou vier incompleto, o quiz bloqueia o início e pede para tentar novamente. Ele não troca silenciosamente para uma lista reduzida.
