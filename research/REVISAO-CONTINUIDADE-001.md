# Revisão dos cinco casos de continuidade — 001

Data: 2026-12-18  
Escopo: IDs 58, 428, 481, 613 e 403 da Akabab Superhero API 0.3.0.  
Status: recomendação editorial para validação; não altera seleção de produção, algoritmo ou deploy.

## Critérios aplicados

1. O personagem precisa ter atuação heroica reconhecível dentro do escopo amplo de qualquer franquia.
2. O registro da API precisa corresponder à identidade que será pesquisada.
3. O perfil psicológico precisa representar uma identidade/continuidade delimitada.
4. Quando a entidade é composta, não humana ou tem múltiplos agentes internos, não se deve inventar uma personalidade unitária.
5. Dados de alinhamento da API servem apenas para catalogação, nunca como evidência psicológica.

## Resultado executivo

| ID | Personagem | Recomendação | Condição |
|---:|---|---|---|
| 58 | Azrael | Manter | Fixar exclusivamente Michael Washington Lane, sem importar histórias de Jean-Paul Valley. |
| 428 | Man-Thing | Manter como candidato especial | Perfil só com evidências narrativas claras; aceitar dimensões `null` quando o personagem não oferecer comportamento verbal/decisório suficiente. |
| 481 | Namor | Manter com continuidade delimitada | Usar Namor McKenzie da continuidade principal Earth-616; avaliar apenas arcos em que atua como herói/aliado, registrar contradições sem apagá-las. |
| 613 | Spectre | Suspender perfil unitário | O registro da API aponta Aztar, não Jim Corrigan. Não tratar Aztar, Corrigan e outros hospedeiros como uma única pessoa. |
| 403 | Legion | Suspender perfil unitário padrão | David Haller tem múltiplas personalidades/identidades; só criar perfil se houver metodologia explícita para separar David, alters e comportamento do conjunto. |

## Análise individual

### ID 58 — Azrael (Michael Washington Lane)

**Identidade da API:** Michael Washington Lane; DC Comics.

A página oficial da DC para `Azrael #1` identifica Michael Lane e descreve explicitamente uma busca por redenção e conflito sobre servir à Ordem da Pureza como instrumento de justiça. Isso fornece um arco narrativo que pode ser estudado sem depender da reputação genérica do codinome.

**Decisão recomendada:** manter. O dossiê deve ser exclusivamente de Michael Lane. Jean-Paul Valley é outro indivíduo que também usa o nome Azrael e não pode fornecer evidências para este perfil.

Fonte principal: https://www.dc.com/comics/azrael-2009/azrael-1

### ID 428 — Man-Thing (Dr. Theodore Sallis)

**Identidade da API:** Dr. Theodore Sallis; Marvel Comics.

O material editorial da Marvel descreve Man-Thing como guardião do Nexus of All Realities e apresenta histórias em que protege pessoas e atua com aliados. Isso sustenta a inclusão como herói atípico no escopo amplo, mas não garante evidência suficiente para todas as dimensões psicológicas.

**Decisão recomendada:** manter como candidato especial. Não antropomorfizar o personagem nem deduzir empatia, estratégia ou justiça a partir da aparência, poderes ou função de guardião. Procurar decisões e ações concretas em histórias delimitadas; manter `null` onde não houver evidência.

Fontes:
- https://share.marvel.com/comics/discover/1444/self-contained-stories
- https://www.marvel.com/comics/issue/ (índice editorial; localizar histórias específicas antes de usar como evidência)

### ID 481 — Namor (Namor McKenzie)

**Identidade da API:** Namor McKenzie; Marvel Comics.

A própria Marvel descreve Namor como personagem que oscila entre defender a humanidade e causar danos a ela, e seu material editorial reconhece sua história como herói, anti-herói e vilão. Isso não torna impossível estudá-lo, mas torna inadequado construir um perfil sem recorte de continuidade e sem registrar contradições.

**Decisão recomendada:** manter com escopo explícito na continuidade principal Earth-616. O dossiê deve privilegiar arcos em que atua como herói ou aliado, mas não pode apagar ações contraditórias que sejam centrais à sua caracterização. Não converter orgulho, realeza ou liderança em traços psicológicos sem evidência narrativa.

Fontes:
- https://share.marvel.com/comics/discover/1105/namor-the-golden-age-hero
- https://www.youtube.com/watch?v=QmDWgNV5f4c
- https://www.smithsonianmag.com/history/the-mesoamerican-influences-behind-namor-from-black-panther-wakanda-forever-180981106/

### ID 613 — Spectre (Aztar)

**Identidade da API:** Aztar; o campo publisher da API também aparece como Aztar, não DC Comics.

A DC descreve Jim Corrigan como hospedeiro humano do Spectre e distingue a função da entidade — espírito de vingança — da humanidade do hospedeiro. A própria DC também discute Aztar como a entidade/força associada ao poder do Spectre. Portanto, o ID 613 não deve ser presumido como um perfil psicológico de Jim Corrigan.

**Decisão recomendada:** suspender a criação de um perfil unitário para o ID 613. Se o projeto quiser incluir Spectre futuramente, será necessário definir uma entidade-alvo distinta, por exemplo Jim Corrigan como hospedeiro, e criar outro registro editorial claramente identificado. Não fundir Aztar e Corrigan.

Fontes:
- https://www.dc.com/blog/2015/02/13/waiting-for-the-man-and-for-more-constantine
- https://www.dc.com/blog/2023/01/04/ask-the-question-when-did-the-jokers-ha-ha-ha-graffiti-debut
- https://www.dc.com/graphic-novels/the-golden-age-spectre-archives-2003/the-golden-age-spectre-archives-vol-1

### ID 403 — Legion (David Haller)

**Identidade da API:** David Haller; Marvel Comics.

A Marvel caracteriza David Haller como alguém com múltiplas personalidades, cada uma associada a poderes distintos, e descreve conflitos narrativos em torno do controle dessas identidades. Um perfil simples poderia confundir características de alters diferentes com uma personalidade única ou tratar a condição do personagem como atalho para inferir traços.

**Decisão recomendada:** suspender o perfil padrão. Pode ser reconsiderado com uma metodologia própria: separar evidências de David em primeira pessoa, de alters nomeados e de ações sob influência/controle de cada alter. Não usar diagnóstico, condição mental ou poderes como pontuação psicológica.

Fonte principal: https://share.marvel.com/comics/discover/561/legion

## Encaminhamento

- Elegíveis para seguir à pesquisa narrativa: Azrael/Michael Lane, Man-Thing/Theodore Sallis e Namor/Namor McKenzie.
- Suspensos para perfil psicológico unitário: Spectre/Aztar e Legion/David Haller.
- A suspensão não declara que Spectre ou Legion não sejam heróis; indica apenas que o registro atual não oferece uma unidade psicológica segura para o modelo atual.
- Antes de produzir qualquer perfil, fixar continuidade e coletar evidências específicas por dimensão.
- Nenhuma dessas recomendações altera automaticamente a shortlist de produção. A revisão editorial final deve aprovar os três candidatos especiais e a suspensão dos dois perfis unitários.
