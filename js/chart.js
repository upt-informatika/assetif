/* -------------------------------------------------------------
 * CHARTS HANDLER - ASTRA CORPORATE DMAIC PRESENTATION (VERSI 2)
 * ------------------------------------------------------------- */

// Store active chart instances so we can destroy and recreate them for slide transition animations
const activeCharts = {};

window.animateSlideCharts = function(slideIndex) {
  // Destroy old charts to clean up memory and enable clean animations on entry
  if (activeCharts[slideIndex]) {
    activeCharts[slideIndex].forEach(chart => chart.destroy());
    activeCharts[slideIndex] = [];
  } else {
    activeCharts[slideIndex] = [];
  }

  // Define themes
  const astraBlue = '#00529C';
  const astraBlueDark = '#002D62';
  const astraGrey = '#6E7B8B';
  const accentTeal = '#00A896';
  const accentOrange = '#FF7A00';
  const accentRed = '#D32F2F';

  // SLIDE 17: Current KPI (Gauge, Progress Circle, Mini Charts)
  if (slideIndex === 16) { // 17th slide is index 16
    const ctxGauge = document.getElementById('gaugeChart');
    if (ctxGauge) {
      // Gauge Style Chart using Doughnut with semi-circle configurations
      const chart = new Chart(ctxGauge, {
        type: 'doughnut',
        data: {
          labels: ['Sesuai Target', 'Keterlambatan / Gap'],
          datasets: [{
            data: [35, 65],
            backgroundColor: [accentTeal, accentRed],
            borderWidth: 0
          }]
        },
        options: {
          rotation: -90,
          circumference: 180,
          cutout: '80%',
          plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
          },
          aspectRatio: 2,
          responsive: true,
          maintainAspectRatio: false
        }
      });
      activeCharts[slideIndex].push(chart);
    }

    const ctxProgress = document.getElementById('progressCircleChart');
    if (ctxProgress) {
      const chart = new Chart(ctxProgress, {
        type: 'doughnut',
        data: {
          labels: ['Digitalized', 'Manual'],
          datasets: [{
            data: [25, 75],
            backgroundColor: [astraBlue, '#E1E8ED'],
            borderWidth: 0
          }]
        },
        options: {
          cutout: '80%',
          plugins: {
            legend: { display: false }
          },
          responsive: true,
          maintainAspectRatio: false
        }
      });
      activeCharts[slideIndex].push(chart);
    }
  }

  // SLIDE 19: Pareto Chart (Spreadsheet 42%, Stock Opname 31%, Laboratorium 28% issue distribution)
  if (slideIndex === 18) { // 19th slide is index 18
    const ctxPareto = document.getElementById('paretoChart');
    if (ctxPareto) {
      const chart = new Chart(ctxPareto, {
        type: 'bar',
        data: {
          labels: ['Spreadsheet Error', 'Delay Stock Opname', 'Lab Issue / Mismatch', 'Lain-lain'],
          datasets: [
            {
              label: 'Persentase Masalah (%)',
              data: [42, 31, 18, 9],
              backgroundColor: astraBlue,
              order: 2,
              yAxisID: 'y'
            },
            {
              label: 'Kumulatif (%)',
              data: [42, 73, 91, 100],
              borderColor: accentOrange,
              backgroundColor: accentOrange,
              type: 'line',
              borderWidth: 3,
              pointBackgroundColor: accentOrange,
              fill: false,
              order: 1,
              yAxisID: 'yCumulative'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              title: {
                display: true,
                text: 'Frekuensi (%)',
                color: astraBlueDark,
                font: { weight: 'bold' }
              }
            },
            yCumulative: {
              position: 'right',
              beginAtZero: true,
              max: 100,
              grid: { drawOnChartArea: false },
              title: {
                display: true,
                text: 'Kumulatif (%)',
                color: accentOrange,
                font: { weight: 'bold' }
              }
            }
          },
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
      activeCharts[slideIndex].push(chart);
    }
  }

  // SLIDE 39: Dashboard KPI Control (Pie Chart, Radar Chart, Horizontal Bar)
  if (slideIndex === 38) { // 39th slide is index 38
    const ctxPie = document.getElementById('controlPieChart');
    if (ctxPie) {
      const chart = new Chart(ctxPie, {
        type: 'pie',
        data: {
          labels: ['Asset Aktif', 'Non-Asset Aktif', 'Habis Pakai', 'Rusak/Penghapusan'],
          datasets: [{
            data: [866, 1200, 450, 45],
            backgroundColor: [astraBlue, accentTeal, accentOrange, accentRed]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
      activeCharts[slideIndex].push(chart);
    }

    const ctxRadar = document.getElementById('controlRadarChart');
    if (ctxRadar) {
      const chart = new Chart(ctxRadar, {
        type: 'radar',
        data: {
          labels: ['Kecepatan (Cycle Time)', 'Akurasi Data', 'Paperless', 'Kemudahan Audit', 'Kepuasan User'],
          datasets: [
            {
              label: 'Versi 1 (Baseline)',
              data: [60, 70, 50, 40, 65],
              borderColor: accentOrange,
              backgroundColor: 'rgba(255, 122, 0, 0.2)',
              borderWidth: 2
            },
            {
              label: 'Versi 2 (Target & Aktual)',
              data: [95, 99, 100, 95, 92],
              borderColor: astraBlue,
              backgroundColor: 'rgba(0, 82, 156, 0.2)',
              borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { display: true },
              suggestedMin: 0,
              suggestedMax: 100
            }
          },
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
      activeCharts[slideIndex].push(chart);
    }
  }

  // SLIDE 40: Before vs After (Cycle Times Bar Chart)
  if (slideIndex === 39) { // 40th slide is index 39
    const ctxBarBeforeAfter = document.getElementById('beforeAfterBarChart');
    if (ctxBarBeforeAfter) {
      const chart = new Chart(ctxBarBeforeAfter, {
        type: 'bar',
        data: {
          labels: ['Stock Opname Asset', 'Stock Opname Material', 'Mutasi Approval', 'Pemberkasan DUPAT'],
          datasets: [
            {
              label: 'Sebelum (Hari)',
              data: [15, 7, 5, 10],
              backgroundColor: accentRed
            },
            {
              label: 'Sesudah (Hari)',
              data: [2, 1, 0.5, 1],
              backgroundColor: accentTeal
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Durasi (Hari kerja)',
                font: { weight: 'bold' }
              }
            }
          },
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
      activeCharts[slideIndex].push(chart);
    }
  }
};
