# Integração de evidências — lote 001

## Escopo
Integração controlada dos cinco patches com pontuação encontrados nos dossiês complementares evidence-expansion-007 e 008, sobre a base research/hybrid-profile-continuous-013.

## Resultado
- **4 dimensões integradas** nos perfis originais.
- **1 dimensão adiada** por incompatibilidade entre o recorte da evidência e a identidade/continuidade do perfil.
- As quatro pontuações aplicadas permanecem provisórias, confiança baixa e sujeitas à validação por cenas primárias.
- As demais sete dimensões de cada perfil permanecem placeholders 50, explicitamente não factuais.

## Patches aplicados
| ID | Personagem | Dimensão | Nota | Confiança | Fonte |
|---|---|---:|---:|---|---|
| 8 | Adam Strange | coragem | 78 | baixa | https://www.dc.com/graphic-novels/strange-adventures |
| 28 | Animal Man | empatia | 78 | baixa | https://www.dc.com/graphic-novels/animal-man-by-grant-morrison-book-one |
| 145 | Cable | coragem | 86 | baixa | https://cdn.marvel.com/u/prod/marvel/i/pdf/FRPGDMARRPG2024001_fullbook_LR.pdf#page=6 |
| 150 | Captain Atom | coragem | 78 | baixa | https://www.dc.com/comics/captain-atom-2011/captain-atom-0 |

Cada patch foi inserido em `detailedPass.scores` e `detailedPass.dimensions`, com justificativa, nível L2 e confiança baixa. As fontes e a evidência resumida também foram anexadas a `mediumPass`. O primeiro passe rápido foi preservado como registro histórico e explicitamente marcado como anterior ao patch.

## Dimensão adiada
**Batman II / Dick Grayson — independência 82.** Não foi aplicada ao perfil porque o registro está com `continuityStatus=identity-or-continuity-needs-review` e continuidade “Nightwing; identidade/continuidade a confirmar”. A evidência documenta a trajetória Robin → Nightwing; transferi-la automaticamente para o período Batman II misturaria fases narrativas. O patch permanece no dossiê evidence-expansion-007 aguardando confirmação do recorte.

## Limitações e segurança metodológica
- Nenhum valor foi convertido em nota definitiva ou elegível para ranking automaticamente.
- Nenhuma dimensão adicional foi inferida a partir de poderes, função, alinhamento ou reputação.
- O registro de Animal Man conserva o identificador formal “Bernhard Baker”; a evidência refere-se a Buddy Baker, seu nome usual. Recomenda-se normalizar o nome civil em revisão de identidade, sem alterar o ID.
- A integração altera apenas a cópia de pesquisa em branch separada. Não altera produção, não faz merge e não executa deploy.
