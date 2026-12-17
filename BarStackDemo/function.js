const sensorEndpoint = 'http://localhost:1880/api/measurements';
const sensorPollIntervalMs = 10000;
let sensorUnavailable = false;

const createChart = async () => {
  const response = await fetch('./data.json');
  if (!response.ok) {
    throw new Error(`Could not load data.json (HTTP ${response.status}).`);
  }

  const data = await response.json();
  data.datasets.forEach((dataset, datasetIndex) => {
    const opacity = datasetIndex === 0 ? 0.7 : 0.45;
    dataset.backgroundColor = dataset.data.map((level) => {
      if (level < 50) return `rgba(0, 128, 0, ${opacity})`;
      if (level <= 60) return `rgba(255, 165, 0, ${opacity})`;
      return `rgba(255, 0, 0, ${opacity})`;
    });
  });

  const config = {
    type: 'bar',
    data: data,
    options: {
      plugins: {
        title: {
          display: true,
          text: 'Ljudaktivitet under dagen (sensorvärde 0–70)'
        }
      },
      responsive: true
    }
  };

  const chart = new Chart(document.getElementById('myChart'), config);
  pollSensor(chart);
};

const periodIndexFor = (timestamp) => {
  const hour = new Date(timestamp).getHours();
  if (hour >= 8 && hour < 11) return 0;
  if (hour >= 11 && hour < 14) return 1;
  if (hour >= 14 && hour < 17) return 2;
  return -1;
};

const pollSensor = async (chart) => {
  const sensorStatus = document.getElementById('sensorStatus');
  try {
    const response = await fetch(sensorEndpoint, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Sensor endpoint returned HTTP ${response.status}.`);
    }

    const measurement = await response.json();
    if (
      !Number.isFinite(measurement.level) ||
      measurement.level < 0 ||
      measurement.level > 70 ||
      typeof measurement.timestamp !== 'string' ||
      !Number.isFinite(Date.parse(measurement.timestamp))
    ) {
      throw new Error('Sensor endpoint returned an invalid measurement.');
    }
    sensorUnavailable = false;

    const periodIndex = periodIndexFor(measurement.timestamp);
    if (periodIndex === -1) {
      sensorStatus.textContent = 'Sensor connected; its latest reading is outside the chart periods (08:00–17:00).';
      return;
    }

    const measuredDataset = chart.data.datasets[1];
    measuredDataset.data[periodIndex] = measurement.level;
    measuredDataset.backgroundColor[periodIndex] = measurement.level < 50
      ? '#31966f'
      : measurement.level <= 60
        ? '#eaaa35'
        : '#d6575a';
    chart.update('none');

    const periodName = chart.data.labels[periodIndex].join(' ');
    sensorStatus.textContent =
      `Sensor updated ${periodName} with a sound-activity score (not dB). Other periods still show example data.`;
  } catch (error) {
    sensorStatus.textContent = 'Showing example data; the live Node-RED sensor endpoint is unavailable.';
    if (!sensorUnavailable) {
      console.warn('Could not update chart from sensor:', error);
    }
    sensorUnavailable = true;
  } finally {
    window.setTimeout(() => pollSensor(chart), sensorPollIntervalMs);
  }
};

createChart().catch((error) => {
  const chartError = document.getElementById('chartError');
  chartError.hidden = false;
  chartError.textContent = 'The chart data could not be loaded.';
  console.error('Could not load chart:', error);
});
