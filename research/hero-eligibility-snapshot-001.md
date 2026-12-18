# Auditoria da Seleção Heroica do Quiz — Snapshot 001

## Resultado
- Shortlist editorial principal: 141 personagens.
- Perfis narrativos no catálogo: 138.
- Personagens da shortlist com perfil disponível: 75.
- Personagens da shortlist sem perfil narrativo: 66.
- A aplicação atualmente usa `biography.alignment === "good"` como filtro. Esse critério retorna 102 registros, mas 27 deles não constam na seleção principal; ao mesmo tempo, deixa de fora 66 personagens da shortlist por falta de perfil.

## Consequência
O teste de simulação foi ajustado para usar a interseção real entre a seleção editorial principal e os perfis existentes: 75 perfis. Isso audita a lista aprovada sem misturar alinhamento da API com a decisão editorial de quem é herói.

## Próxima correção necessária
1. Substituir o filtro de alinhamento da API pelo filtro da shortlist editorial.
2. Criar os 66 perfis narrativos que faltam, se a intenção for disponibilizar a seleção principal inteira.
3. Revisar e excluir do ranking os perfis atuais que não pertencem à seleção principal, sem necessariamente apagar seus registros de pesquisa.
4. Só então repetir a simulação e publicar a mudança.

A simulação não altera produção. Este relatório registra uma inconsistência real entre a seleção editorial e o filtro atualmente usado pela interface.
