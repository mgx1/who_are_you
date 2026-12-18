# Revisão híbrida contínua — lote 004 (50 personagens)

## Escopo e seleção

- 50 personagens selecionados do catálogo, IDs acima de 320.
- Seleção exclui os 130 dossiês já registrados nos cinco lotes híbridos anteriores.
- O corte acima do ID 320 evita sobreposição com a auditoria global anterior, que já havia revisado os IDs 1–320 e identificado 56 perfis com pontuação narrativa.
- Este arquivo registra as três passagens do lote: rápida, média e detalhada. A pesquisa está concluída como triagem de evidências, mas não como pontuação final.

## Resultado da primeira passagem

- 50 personagens listados.
- 0 novas pontuações atribuídas nesta passagem.
- 8 dimensões mantidas como null em todos os registros até haver evidência narrativa suficiente.
- Casos com identidade, editora/metadados ou continuidade que exigem delimitação estão sinalizados individualmente no JSON.

## Alertas metodológicos prioritários

- **Huntress (ID 334):** a API informa publisher “Batgirl III”, mas a identidade indicada é Helena Bertinelli.
- **Impulse (ID 340):** a API informa publisher “Flash IV”; a identidade é Bart Allen, também associado a Kid Flash II.
- **Iron Fist (ID 345):** não transferir material sobre Lin Lie para Danny Rand sem confirmar qual identidade o ID representa.
- **Isis (ID 348):** confirmar a identidade específica antes de usar fontes; há colisões de nome entre franquias.
- **Jack-Jack (ID 351):** metadado “Dark Horse Comics” não corresponde à origem da personagem em Os Incríveis.
- **Kevin 11 (ID 382):** metadado “DC Comics” não corresponde à franquia Ben 10.
- **Kang (ID 379):** múltiplas identidades temporais e variantes; manter pendente para decisão metodológica, sem consolidar variantes automaticamente.
- **Killer Frost (ID 387):** o codinome foi usado por diferentes personagens; continuidade/portadora precisa ser fixada.
- **James Bond, Jason Bourne, Katniss Everdeen, Judge Dredd, King Kong, Kirk e Picard:** delimitar a continuidade-base antes de qualquer nota.

## Fontes localizadas nesta passagem

As referências associadas no JSON servem para identificação, continuidade ou enquadramento editorial. Não foram tratadas como evidência psicológica por si só. Entre elas estão páginas oficiais de DC, Marvel, Star Trek, 2000 AD e Dark Horse.

## Atualização da passagem média

Os 50 personagens receberam uma primeira revisão de fontes e continuidade. O JSON separa evidência narrativa, lacunas e questões que exigem leitura de histórias específicas. Algumas entradas têm fontes oficiais com evidência editorial mais clara; outras continuam sem fonte primária suficiente. Nenhuma nota foi atribuída nesta passagem.

## Passagem detalhada — personagens 1 a 10

A análise detalhada começou pelos dez primeiros personagens. Foram registrados exemplos narrativos específicos para Hela, Hellboy, Hellcat, Hercules, Hit-Girl, Hope Summers, Human Torch, Huntress, Husk e Hybrid. Hellboy e Huntress já apresentam evidências mais concretas para aprofundamento; nos demais, as fontes encontradas ainda são resumos editoriais, evidência indireta ou insuficientes. Nenhuma pontuação numérica foi atribuída: os registros indicam dimensões candidatas, nível de evidência e o que falta validar.

## Passagem detalhada — personagens 11 a 20

A segunda dezena foi analisada. Impulse e Indiana Jones agora têm evidências editoriais específicas para aprofundar coragem, responsabilidade e vínculos, mas ainda sem pontuações numéricas. Hyperion permanece com alerta de variantes de continuidade; Indigo, com alerta sobre agência e possível influência do espectro emocional. Hydro-Man, Iceman, Ink, Mulher Invisível, Iron Fist e Iron Monger continuam sem evidência narrativa primária suficiente para pontuar nesta etapa.

Nenhuma nota foi atribuída. As fontes e ressalvas estão registradas individualmente no JSON.

## Passagem detalhada — personagens 21 a 30

A terceira dezena também foi examinada. Jar Jar Binks e Jessica Cruz têm evidências editoriais e ações específicas que justificam aprofundamento; James T. Kirk tem caracterização editorial explícita, mas ainda precisa de validação episódio a episódio. Isis permanece com alerta de agência/coerção; Jack-Jack é limitado pela idade e pelo material disponível. Jack of Hearts, James Bond, Jason Bourne, Jean-Luc Picard e Jennifer Kale seguem sem base narrativa suficiente para pontuação. Nenhuma nota numérica foi atribuída.

## Passagem detalhada — personagens 31 a 40

A quarta dezena foi examinada. Justice/Vance Astrovik tem uma sequência biográfica útil para aprofundar responsabilidade, mudança e controle, mas a fonte secundária precisa ser conferida nos quadrinhos. Janeway, Katniss, Kick-Ass, Wallace West e Killer Croc têm enquadramentos editoriais ou sinopses que ajudam a localizar histórias, sem sustentar notas ainda. Jubilee está restrita à adaptação X-Men '97 até decisão de continuidade. Kang permanece como caso de variantes temporais para decisão metodológica. Jim e JJ Powell têm apenas sinopses gerais; John Wraith, Jolt e Juggernaut seguem sem evidência primária suficiente.

## Passagem detalhada — personagens 41 a 50

A última dezena foi examinada. Caitlin Snow/Killer Frost tem evidência editorial de resgate e tentativa de superar o legado do manto, sem mistura com Crystal Frost ou Louise Lincoln. Kevin 11 exige corrigir o publisher e fixar a versão de Ben 10. King Kong depende de escolha de filme/continuidade. Judge Dredd exige leitura de histórias que desafiem a própria instituição; Kilowog tem sobretudo caracterização de papel; King Shark requer distinguir instinto, coerção e decisão. Junkpile continua com identidade/motivações por verificar.

## Resultado da passagem detalhada

- 50/50 personagens examinados.
- 0 pontuações numéricas atribuídas; todas as oito dimensões permanecem null quando não há evidência suficiente.
- Evidências parciais e editoriais foram registradas com nível e ressalvas no JSON; não equivalem a notas.
- Casos de continuidade, identidade, agência e versão foram mantidos explicitamente pendentes.

## Próxima etapa editorial

A triagem das três passagens está concluída. O passo seguinte não é atribuir notas em massa: é validar em histórias/episódios primários as evidências candidatas, resolver os casos de continuidade e então decidir conjuntamente quais dimensões podem receber pontuação. O lote continua isolado na branch de pesquisa; não há integração automática.

## Produção

Pesquisa apenas. Nenhuma alteração no banco de produção, ranking, algoritmo, Worker, branch main ou deploy.
