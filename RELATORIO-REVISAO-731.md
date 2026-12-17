# Atualização do catálogo — 17/12/2026

O diagnóstico executado no Worker confirmou que as três URLs públicas retornam os mesmos 563 registros, com 563 IDs únicos, sem duplicações, maior ID 731 e presença do ID 731. Portanto, 731 é o maior identificador, não a quantidade de personagens.

Esta versão aceita catálogos com pelo menos 500 registros, IDs numéricos únicos e presença do ID 731. O quiz exibe a quantidade efetivamente carregada e compara todos os personagens recebidos. Não inventa nem completa registros ausentes.

A rota `/api/diagnostics/catalog` informa quantidade, IDs únicos, maior ID e presença do ID 731. A simulação local também foi ajustada para aceitar a base observada.

Limitação: as simulações de distribuição dos vencedores precisam ser executadas contra o Worker publicado para medir a distribuição real dos 563 personagens.
