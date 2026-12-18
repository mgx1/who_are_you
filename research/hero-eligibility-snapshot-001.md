# Auditoria da seleção editorial — implementação 141

Status: correção preparada no branch `hero-selection-141-implementation`.

A seleção editorial principal contém **141 IDs**. O catálogo narrativo foi completado para conter exatamente esses 141 perfis. Os 66 perfis ausentes receberam estimativas interpretativas não validadas, identificadas como `ESTIMATE`, confiança `low` e peso efetivo `0.25` no matcher.

O carregador usa `public/data/hero-profile-ids.json` como fonte única de elegibilidade. O alinhamento `good` da API não é mais critério de seleção.

## Estado após a correção

- IDs selecionados: 141
- Perfis disponíveis: 141
- Perfis ausentes: 0
- Personagens fora da seleção no ranking: 0
- Perguntas: 22 originais + 8 especiais = 30
- Novas estimativas: 66
- Validação narrativa das estimativas: pendente

As notas novas são hipóteses interpretativas para fins lúdicos, não evidência verificada nem avaliação psicológica objetiva.
