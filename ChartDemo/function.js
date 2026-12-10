const soundLevelColor = (level) => {
  if (level < 50) return 'green';
  if (level < 65) return 'orange';
  return 'red';
};

const isValidSeries = (series) =>
  series &&
  Array.isArray(series.labels) &&
  Array.isArray(series.soundLevels) &&
  series.labels.length > 0 &&
  series.labels.length === series.soundLevels.length &&
  series.labels.every((label) => typeof label === 'string') &&
  series.soundLevels.every((level) => typeof level === 'number' && Number.isFinite(level) && level >= 0);

const createChart = async () => {
  const response = await fetch('./data.json');
  if (!response.ok) {
    throw new Error(`Kunde inte läsa data.json (HTTP ${response.status}).`);
  }

  const data = await response.json();
  const morningData = data && data.details && data.details.Morgon;
  const morningHours = ['07:00', '08:00', '09:00', '10:00', '11:00'];
  if (
    !isValidSeries(data) ||
    !data.labels.includes('Morgon') ||
    !isValidSeries(morningData) ||
    morningData.labels.length !== morningHours.length ||
    !morningHours.every((hour, index) => morningData.labels[index] === hour)
  ) {
    throw new Error('data.json har ett ogiltigt format.');
  }

  const backButton = document.getElementById('backButton');
  let isMorningDetail = false;
  const setChartSeries = (series, title) => {
    const colors = series.soundLevels.map(soundLevelColor);
    soundChart.data.labels = series.labels;
    soundChart.data.datasets[0].data = series.soundLevels;
    soundChart.data.datasets[0].backgroundColor = colors;
    soundChart.data.datasets[0].borderColor = colors;
    soundChart.options.plugins.title.text = title;
    soundChart.update();
  };

  const config = {
    type: 'bar',
    data: {
      labels: data.labels,
      datasets: [{
        label: 'Ljudnivå (dB)',
        data: data.soundLevels,
        backgroundColor: data.soundLevels.map(soundLevelColor),
        borderColor: data.soundLevels.map(soundLevelColor),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: true,
          text: 'Förväntad ljudnivå under dagen'
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Ljudnivå (dB)'
          }
        }
      },
      onClick: (_event, elements) => {
        if (isMorningDetail || elements.length === 0 || data.labels[elements[0].index] !== 'Morgon') {
          return;
        }

        isMorningDetail = true;
        backButton.hidden = false;
        setChartSeries(morningData, 'Ljudnivå under morgonen');
      },
      onHover: (_event, elements, chart) => {
        chart.canvas.style.cursor =
          !isMorningDetail && elements.some((element) => data.labels[element.index] === 'Morgon')
            ? 'pointer'
            : 'default';
      }
    },
  };

  const soundChart = new Chart(document.getElementById('myCanvas'), config);
  backButton.addEventListener('click', () => {
    isMorningDetail = false;
    backButton.hidden = true;
    setChartSeries(data, 'Förväntad ljudnivå under dagen');
  });
};

createChart().catch((error) => {
  const chartError = document.getElementById('chartError');
  chartError.hidden = false;
  chartError.textContent = 'Diagrammet kunde inte läsas in. Kontrollera data.json.';
  console.error('Kunde inte läsa in diagrammet:', error);
});