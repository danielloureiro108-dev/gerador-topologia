# Changelog

## Etapa 2 — tabela e canvas

- Conexões: busca global, ordenação por coluna, seleção múltipla com duplicar/excluir em lote, colar várias linhas do Excel (Ctrl+V), foco na linha destaca os equipamentos no diagrama.
- Canvas: clique seleciona equipamento e destaca vizinhos (resto esmaecido, Esc/clique no fundo limpa), minimapa navegável, snap à grade (20 px), tela cheia. Arrastar só grava após mover 4 px.
- Equipamentos: modo Tabela ou Cards (preferência salva).

## [Redesign TopoStudio Pro] — branch `redesign-topostudio`

### Adicionado
- Identidade TopoStudio Pro: logotipo e favicon SVG próprios.
- Design system em variáveis CSS (cores, espaçamento 4–48px, raios 8/12px, tipografia Manrope/Inter/JetBrains Mono).
- Temas escuro, claro e do sistema, com preferência salva.
- Sidebar recolhível por módulos, topbar com breadcrumb, indicador de salvamento, desfazer/refazer, barra de status.
- Workspace com projetos locais (IndexedDB), miniaturas, renomear, duplicar, exportar e excluir, e 10 modelos.
- Importação de CSV, TSV e Excel (.xlsx sob demanda) com prévia.
- Validação de topologia, página de VLANs, detalhes técnicos de equipamentos, filtros e indicadores no inventário.
- Menu de comandos (Ctrl+K), localizar equipamento (Ctrl+F), atalhos documentados.
- Exportação de conexões em CSV.

### Alterado
- Configurações de API da IA movidas para Configurações > Inteligência artificial.
- Abrir um `.json` agora cria um projeto novo em vez de sobrescrever o atual.
- Botão Novo cria um projeto em branco (o anterior fica salvo no Workspace).

### Preservado
- Todas as funções originais de diagrama, folha de engenharia, exportações e IA; compatibilidade com `.json` antigos.
