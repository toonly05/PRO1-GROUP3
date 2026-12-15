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
      if (level < 65) return `rgba(255, 165, 0, ${opacity})`;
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
          text: 'Ljudnivåer under dagen'
        }
      },
      responsive: true
    }
  };

  new Chart(document.getElementById('myChart'), config);
};

createChart().catch((error) => {
  const chartError = document.getElementById('chartError');
  chartError.hidden = false;
  chartError.textContent = 'The chart data could not be loaded.';
  console.error('Could not load chart:', error);
});
