# Relatório do redesign — TopoStudio Pro

## Decisões técnicas
- **Arquitetura**: mantido o arquivo único `index.html` em JavaScript puro (decisão do dono do projeto). Sem React, Vite ou dependências obrigatórias. Os ícones são SVG embutidos no estilo Lucide (a biblioteca não é carregada).
- **Estado e dados**: o modelo (linhas de conexão + metadados por equipamento) não mudou. Campos novos ficam em `equipamentos[chave]` do `.json`, então arquivos antigos abrem e arquivos novos abrem em versões antigas (campos extras são ignorados).
- **Persistência**: projetos no IndexedDB (`topostudio/projects`); cópia de trabalho continua em `localStorage` (`gerador-topologia:v1`); projeto ativo em `topostudio:cur`.

## Validação de topologia (metodologia)
Todas as verificações são determinísticas e usam só campos preenchidos:
- Erro: conexão incompleta, origem = destino, conexão duplicada, porta física usada em mais de um cabo, VLAN fora de 1–4094, IP inválido, IP duplicado.
- Atenção: porta não identificada (exceto em nuvem/internet/VPN), tipo de cabo ausente, VLAN em formato não reconhecido.
- Informação: trunk (pelo nome) sem VLAN; tipo de equipamento inferido pelo nome.
- Validado: cada verificação sem ocorrências.
Não há pontuação de qualidade. Falta de redundância não é reportada.

## Testes executados (automatizados, Chrome headless, `file://`)
- Carga sem erros de console; workspace; criação de projeto a partir de modelo; render do diagrama.
- Temas escuro e claro; persistência em IndexedDB com miniatura; reabrir projeto.
- Desfazer; validação; detalhes de equipamento (salvar IP e fabricante).
- Abrir `.json` no formato antigo; exportar JSON, SVG, PNG e CSV; folha de engenharia (pré-visualização).
- Menu de comandos (Ctrl+K); páginas de configurações e IA; telas 1366×768, 1920×1080 e 420×800 (sem rolagem horizontal da página).
- Carga: 50, 100, 250, 500 e 1000 conexões sem erros. Tempo de importação ~0,5 s (50 a 100), 1,3 s (250), 2,7 s (500) e 11 s (1000).

Não testado: importação de `.xlsx` (depende de CDN), chamadas reais de IA, PDF da folha em A1/A0, 2560×1440 e 3840×2160, leitores de tela.

## Limitações e pendências (não implementadas nesta etapa)
- Editor: ferramentas de edição no canvas (selecionar vários, criar conexão/zona/texto/anotação), minimapa, snap, alinhamento, tela cheia dedicada, painel de propriedades lateral contextual (hoje os detalhes abrem em modal), ocultar IP/VLAN/portas/velocidade.
- Conexões: busca global, filtros e ordenação por coluna, seleção múltipla, menu de contexto, redimensionar colunas, autocomplete de interfaces, virtualização.
- Equipamentos: modo cards, campos de velocidade e modo access/trunk por link.
- Biblioteca de equipamentos expandida, símbolos técnicos de engenharia e cores/estilos de link configuráveis (paleta da seção 8 do briefing).
- Importadores Cisco (CDP, LLDP, show interfaces/vlan/running-config) e exportação Draw.io/Excel nativo.
- Folha de engenharia: carimbo com campos novos (cliente, unidade, localização, observações) e exportação PDF vetorial.
- IA: ações contextuais prontas (segmentação, redundância, CDP/LLDP).
- Histórico local de revisões (desfazer funciona só na sessão), Ctrl+D, Delete, Space+arrastar, Web Workers.
- Desempenho acima de ~500 equipamentos: o cálculo de layout é o gargalo (já era assim antes).
- A zona “Zonas e camadas” como página própria não foi criada (zona e camada ficam em Equipamentos).


## Etapa 2 (atualização)

Implementado e testado (Playwright, sem erros de console): busca, ordenação, seleção em lote, duplicar/excluir, destaque por foco, seleção de equipamento com vizinhos, minimapa, snap, cards. Tela cheia depende de permissão do navegador (não testada em headless).
Pendente: painel de propriedades lateral, alinhamento múltiplo, multi-seleção no canvas, redimensionar colunas, menu de contexto, toggles de rótulos (IP/VLAN/zonas), importadores Cisco, exportação Draw.io/Excel nativo, histórico de revisões, Web Workers.
