# Juris

Extensão para Microsoft Edge (compatível com Chromium) que acrescenta uma barra de filtros nos resultados do Google quando a pesquisa contém o termo **"precedentes sobre"**. A interface permite escolher rapidamente fontes de tribunais ou o Jusbrasil e ajustar o período com uma linha do tempo interativa ou atalhos de datas.

## Estrutura
- `extension/manifest.json`: manifesto da extensão (Manifest V3) configurado para executar o script no Google.
- `extension/content.js`: script que injeta a barra de filtros quando a consulta é compatível.
- `extension/styles.css`: estilos da interface (injetados pelo Manifest via content script).

## Como usar a extensão
1. Abra o Microsoft Edge e navegue até `edge://extensions`.
2. Ative o **Modo de desenvolvedor**.
3. Clique em **Carregar sem pacote** e selecione a pasta `extension/` deste repositório.
4. Faça uma busca no Google contendo "precedentes sobre" e a barra de filtros aparecerá no topo dos resultados.

## Funcionalidades do filtro
- **Seleção de fontes**: opções para todos os tribunais, STF, STJ, TJs, TRTs, TRFs e Jusbrasil.
- **Período**: seleção livre por datas, atalhos rápidos (semana, mês, últimos 3/6 meses, 1/3/5 anos) e linha do tempo de cinco anos com dois cursores para arrastar início e fim ao mesmo tempo.

## Observações
A extensão atualmente foca em fornecer a UI sobre a página de resultados; o envio do filtro à busca deve ser conectado conforme a necessidade do fluxo de trabalho do time.
