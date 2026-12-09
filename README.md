# Gerador de Topologia

Ferramenta de página única (um só `index.html`, sem dependências) para montar um diagrama de topologia de rede a partir de uma tabela de de-para de cabos. A interface segue o redesign **TopoStudio Pro**: menu lateral por módulos, visão geral com modelos, validação da topologia, desfazer/refazer, paleta de comandos (Ctrl+K) e temas escuro, claro e do sistema.

## Como usar

Acesse https://danielloureiro108-dev.github.io/gerador-topologia/ ou abra o `index.html` direto no navegador. Preencha a tabela (equipamento origem, porta, tipo de cabo, equipamento destino, porta, nome do link, VLAN) e o diagrama é desenhado na hora.

## Recursos

- Layouts: camadas por tipo, por conexões, horizontal e circular, com arraste manual dos equipamentos.
- Linhas retas ou ortogonais (contornam os equipamentos).
- Tipos de equipamento com ícones: firewall, roteador, switch, hub, modem, servidor, storage, access point, controladora Wi-Fi, câmera/NVR, PC, telefone VoIP, PABX, PLC/OT, impressora, controle de acesso, nuvem/internet, VPN e outro.
- Zonas (ex.: CPD A / CPD B), agrupando equipamentos.
- Cor dos links por função ou por tipo de cabo. Links com `TRUNK` no nome ficam vermelhos tracejados e com `VSAT`, verdes tracejados.
- Tabelas de portas e legenda no diagrama.
- Folha de engenharia A4, A3, A2, A1 e A0 com moldura, carimbo, logo da empresa, revisões e legenda.
- Exporta dados em JSON para outras ferramentas: nodes/links, nodes/edges, vis-network, Cytoscape.js, GoJS (GraphLinksModel) e GNS3 (.gns3).
- Exporta PNG, SVG, PDF (planta) e JSON do projeto; os arquivos usam o título do diagrama como nome.
- IA opcional para gerar conexões a partir de texto ou imagem (Anthropic, OpenAI, Gemini ou servidor compatível com OpenAI, como OpenRouter, Ollama e LM Studio).

## IA e privacidade

A chave do provedor fica só no navegador (localStorage) e as chamadas saem direto do seu navegador para o provedor escolhido. Não envie diagramas com dados sensíveis a modelos gratuitos que possam registrar o conteúdo. Para chamadas funcionarem, abra o arquivo no navegador (e não em visualizadores que bloqueiam rede).

### Ollama Cloud

O Ollama Cloud não libera CORS. Use o proxy local:

```bash
node proxy-ollama.js
```

No gerador, escolha "Compatível com OpenAI", URL base `http://localhost:8787/v1`, a chave do ollama.com e o nome de um modelo cloud.

## Observações

- Os downloads (PNG, SVG, PDF, JSON) e as chamadas de IA só funcionam com o arquivo aberto no navegador.
- Quando o diagrama mostra um exemplo, ele não é guardado no navegador; ao editar seus dados, o projeto é salvo localmente.

## Licença

[MIT](LICENSE)
