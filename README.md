# TopoStudio Pro — Network Engineering Workspace

Sua rede. Uma nova perspectiva.

Plataforma para planejamento, visualização e documentação de infraestruturas de rede. Continua sendo **um único arquivo `index.html`**, sem build e sem backend: funciona aberto direto no navegador e no GitHub Pages.

Publicado em https://danielloureiro108-dev.github.io/gerador-topologia/ (a branch `redesign-topostudio` ainda não está publicada).

## Módulos

- **Workspace**: projetos recentes (miniatura, contagens, data), novo projeto, importar CSV/Excel/JSON, criar com IA e 10 modelos editáveis.
- **Engenharia de rede**: Topologia (diagrama em tela cheia), Conexões (tabela), Equipamentos (inventário com filtros e detalhes técnicos), VLANs.
- **Documentação**: Folha de engenharia (A4–A0, carimbo, logo, revisões, PDF), Validação de topologia, Exportação.
- **Ferramentas**: Assistente de IA (TopoStudio AI), Importar e colar, Configurações, Atalhos e ajuda.

## Recursos preservados

Layouts por camadas, por conexões, horizontal e circular; linhas retas ou ortogonais; zonas; tabelas de portas e legenda; tipos de equipamento com ícones; exportação PNG, SVG, PDF e JSON para vis-network, Cytoscape, GoJS e GNS3; IA com Anthropic, OpenAI, Gemini e servidores compatíveis com OpenAI (Ollama, LM Studio, OpenRouter). Arquivos `.json` antigos continuam abrindo.

## Novidades

- Design system com tokens CSS centralizados, temas escuro (padrão), claro e do sistema, preferência salva no navegador.
- Projetos salvos no IndexedDB com salvamento automático e indicador de salvamento real.
- Desfazer e refazer (Ctrl+Z, Ctrl+Shift+Z), menu de comandos (Ctrl+K) e busca de equipamento (Ctrl+F).
- Validação determinística com localização no diagrama (veja a metodologia em `docs/RELATORIO.md`).
- Detalhes por equipamento: fabricante, modelo, IP, MAC, série, localização, rack e observações. Campos vazios ficam vazios.

## Executar localmente

Abra `index.html` no navegador. Para servir por HTTP: `python3 -m http.server` na pasta e acesse http://localhost:8000.

Fontes (Manrope, Inter, JetBrains Mono) vêm do Google Fonts; sem internet o app usa fontes do sistema. A importação de `.xlsx` carrega a biblioteca SheetJS sob demanda e precisa de internet; CSV funciona offline.

## Publicar no GitHub Pages

Settings > Pages > Deploy from a branch > `main` (raiz). O arquivo `.nojekyll` já existe e todos os caminhos são relativos.

## IA e privacidade

A chave do provedor fica só no navegador (localStorage) e as chamadas saem direto do navegador para o provedor escolhido, somente quando você clica em gerar. Em página estática o armazenamento do navegador não é seguro contra scripts da própria página nem contra quem usa o computador: use chaves com limite de gasto e não marque “lembrar” em máquinas compartilhadas. Chaves não entram nos arquivos exportados.

Ollama Cloud não libera CORS; use o proxy local `node proxy-ollama.js` (URL base `http://localhost:8787/v1`).

## Licença

[MIT](LICENSE)
