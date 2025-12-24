(() => {
  const TARGET_PHRASE = "precedentes sobre";

  function isTargetQuery() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q") || "";
    return query.toLowerCase().includes(TARGET_PHRASE);
  }

  function hasOverlay() {
    return document.getElementById("juris-precedentes-overlay") !== null;
  }

  function formatDate(date) {
    return date.toISOString().split("T")[0];
  }

  function computeDateFromPreset(days) {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - days);
    return { start: formatDate(start), end: formatDate(now) };
  }

  function createPresetButtons(startInput, endInput) {
    const presets = [
      { label: "Esta semana", days: 7 },
      { label: "Este mês", days: 30 },
      { label: "Últimos 3 meses", days: 90 },
      { label: "Últimos 6 meses", days: 180 },
      { label: "Último ano", days: 365 },
      { label: "Últimos 3 anos", days: 365 * 3 },
      { label: "Últimos 5 anos", days: 365 * 5 }
    ];

    const container = document.createElement("div");
    container.className = "jp-preset-buttons";

    presets.forEach((preset) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = preset.label;
      button.addEventListener("click", () => {
        const { start, end } = computeDateFromPreset(preset.days);
        startInput.value = start;
        endInput.value = end;
        startInput.dispatchEvent(new Event("change"));
        endInput.dispatchEvent(new Event("change"));
      });
      container.appendChild(button);
    });

    return container;
  }

  function createTimeline(startInput, endInput) {
    const now = new Date();
    const fiveYearsAgo = new Date();
    fiveYearsAgo.setFullYear(now.getFullYear() - 5);

    const maxDaysRange = Math.round((now - fiveYearsAgo) / (1000 * 60 * 60 * 24));

    const timeline = document.createElement("div");
    timeline.className = "jp-timeline";

    const startRange = document.createElement("input");
    startRange.type = "range";
    startRange.min = 0;
    startRange.max = String(maxDaysRange);
    startRange.value = String(Math.round(maxDaysRange * 0.6));

    const endRange = document.createElement("input");
    endRange.type = "range";
    endRange.min = 0;
    endRange.max = String(maxDaysRange);
    endRange.value = String(Math.round(maxDaysRange * 0.95));

    const labels = document.createElement("div");
    labels.className = "jp-timeline-labels";

    function syncRanges() {
      const startValue = Math.min(Number(startRange.value), Number(endRange.value));
      const endValue = Math.max(Number(startRange.value), Number(endRange.value));
      startRange.value = String(startValue);
      endRange.value = String(endValue);

      const startDate = new Date(now);
      startDate.setDate(startDate.getDate() - (maxDaysRange - startValue));

      const endDate = new Date(now);
      endDate.setDate(endDate.getDate() - (maxDaysRange - endValue));

      startInput.value = formatDate(startDate);
      endInput.value = formatDate(endDate);

      labels.textContent = `${startInput.value} → ${endInput.value}`;
    }

    startRange.addEventListener("input", syncRanges);
    endRange.addEventListener("input", syncRanges);
    syncRanges();

    timeline.appendChild(startRange);
    timeline.appendChild(endRange);
    timeline.appendChild(labels);
    return timeline;
  }

  function createOverlay() {
    const overlay = document.createElement("div");
    overlay.id = "juris-precedentes-overlay";

    const heading = document.createElement("h3");
    heading.textContent = "Filtros para precedentes";

    const sourceLabel = document.createElement("div");
    sourceLabel.className = "jp-section-title";
    sourceLabel.textContent = "Fonte desejada";

    const selectRow = document.createElement("div");
    selectRow.className = "jp-row";
    const siteSelect = document.createElement("select");
    siteSelect.className = "jp-select";
    [
      { value: "tribunais", label: "Todos os tribunais" },
      { value: "stf", label: "Supremo Tribunal Federal" },
      { value: "stj", label: "Superior Tribunal de Justiça" },
      { value: "tjs", label: "Tribunais de Justiça (estaduais)" },
      { value: "trts", label: "Tribunais Regionais do Trabalho" },
      { value: "trfs", label: "Tribunais Regionais Federais" },
      { value: "jusbrasil", label: "Jusbrasil" }
    ].forEach((optionData) => {
      const option = document.createElement("option");
      option.value = optionData.value;
      option.textContent = optionData.label;
      siteSelect.appendChild(option);
    });
    selectRow.appendChild(siteSelect);

    const periodLabel = document.createElement("div");
    periodLabel.className = "jp-section-title";
    periodLabel.textContent = "Período";

    const dateRow = document.createElement("div");
    dateRow.className = "jp-row";
    const startInput = document.createElement("input");
    startInput.type = "date";
    startInput.className = "jp-date-input";
    const endInput = document.createElement("input");
    endInput.type = "date";
    endInput.className = "jp-date-input";

    dateRow.appendChild(startInput);
    dateRow.appendChild(endInput);

    const presets = createPresetButtons(startInput, endInput);
    const timeline = createTimeline(startInput, endInput);

    overlay.appendChild(heading);
    overlay.appendChild(sourceLabel);
    overlay.appendChild(selectRow);
    overlay.appendChild(periodLabel);
    overlay.appendChild(dateRow);
    overlay.appendChild(presets);
    overlay.appendChild(timeline);

    const results = document.getElementById("search") || document.body;
    results.prepend(overlay);
  }

  function initOverlayOnReady() {
    if (!isTargetQuery() || hasOverlay()) return;
    createOverlay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOverlayOnReady);
  } else {
    initOverlayOnReady();
  }
})();
