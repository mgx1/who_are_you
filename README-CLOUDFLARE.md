# WHO ARE YOU? — Cloudflare Workers

Esta versão substitui o servidor Express por um Cloudflare Worker e mantém o site em `public/`.

## Arquivos principais
- `wrangler.jsonc`: configura o Worker e os arquivos estáticos.
- `src/index.js`: rotas `/api/*`, catálogo, detalhes e proxy de imagens.
- `public/`: interface, perguntas, adaptador narrativo e dataset dos dossiês (`public/data/narrative-profiles.json`).

## Configuração na tela Workers Builds
- Repository: `mqx1/who_are_you`
- Root directory: `/` (raiz do repositório)
- Build command: deixe vazio
- Deploy command: `npx wrangler deploy`
- Branch: `main` (ou a branch principal que você usa)

O Cloudflare Workers Builds instala/usa Wrangler e executa o comando de deploy. O `wrangler.jsonc` aponta o Worker e a pasta pública. Consulte a documentação de Workers Builds e Static Assets.

## Segredo opcional da SuperHero API
O catálogo público disponível (atualmente 563 registros válidos) e as imagens da base Akabab funcionam sem token. A rota de busca complementar `/api/characters/search` só funciona se o token for configurado como secret `SUPERHERO_API_TOKEN` no painel Cloudflare:

1. Abra o Worker `who-are-you`.
2. Settings > Variables and Secrets.
3. Add > Secret.
4. Name: `SUPERHERO_API_TOKEN`.
5. Value: seu token.
6. Save e faça um novo deploy.

Nunca coloque o token em `public/`, `index.html`, `quiz-data.js`, `wrangler.jsonc` ou no GitHub.

## Testes após deploy
- `https://SEU-WORKER.workers.dev/api/health`
- `https://SEU-WORKER.workers.dev/api/characters/catalog`
- `https://SEU-WORKER.workers.dev/`

O endpoint do catálogo deve retornar `count` de pelo menos 500 registros válidos e uma lista `characters`. O quiz usa esse endpoint somente para identificação e imagens; os traços de personalidade vêm dos dossiês narrativos estáticos. O runtime atual só ranqueia perfis com ao menos três dimensões válidas em comum (75 elegíveis entre 400 dossiês na versão desta branch; nove casos com continuidade pendente ficam preservados mas fora do ranking).

## Simulação
Execute `npm test` localmente para validar o adaptador e os dossiês. O script `scripts/simulate-catalog.mjs` pode ser executado com Node.js 18+ em um ambiente de desenvolvimento, apontando `CATALOG_URL` para o endpoint público do Worker. Ele compartilha o adaptador e o dataset usados no navegador. Não é executado no Worker porque milhares de comparações podem exceder os limites de CPU de uma requisição gratuita.
