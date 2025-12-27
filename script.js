// ================= THRUST CONTROL =================
const thrust = document.getElementById("thrust");
const thrustValue = document.getElementById("thrustValue");

thrust.oninput = () => {
  thrustValue.innerText = thrust.value + "%";
  if (thrust.value < 50) thrustValue.style.color = "#00ff9c";
  else if (thrust.value < 75) thrustValue.style.color = "#ffd166";
  else thrustValue.style.color = "#ff4d6d";
};

// ================= ALTITUDE =================
function setAltitude() {
  document.getElementById("targetAltDisplay").innerText =
    document.getElementById("targetAlt").value;
}

// ================= CENTER TEXT PLUGIN =================
Chart.register({
  id: 'centerText',
  beforeDraw(chart) {
    const { width, height, ctx } = chart;
    const value = chart.data.datasets[0].data[0] + "%";
    ctx.save();
    ctx.font = 'bold 16px Segoe UI';
    ctx.fillStyle = '#e0e6ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(value, width / 2, height / 2);
    ctx.restore();
  }
});

// ================= XYZ SCATTER (3D PROJECTED) =================
const xyzChart = new Chart(document.getElementById("xyzChart"), {
  type: 'scatter',
  data: {
    datasets: [{
      label: 'Target Location',
      data: [{ x: 0, y: 0 }],
      backgroundColor: '#4cc9f0',
      pointRadius: 7
    }]
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {
      x: {
        title: { display: true, text: 'X Axis (m)', color: '#e0e6ff' },
        ticks: { color: '#e0e6ff' }
      },
      y: {
        title: { display: true, text: 'YZ Projection (m)', color: '#e0e6ff' },
        ticks: { color: '#e0e6ff' }
      }
    }
  }
});

function setTarget() {
  const x = Number(document.getElementById("xInput").value);
  const y = Number(document.getElementById("yInput").value);
  const z = Number(document.getElementById("zInput").value);

  const projectedYZ = Math.sqrt(y*y + z*z);
  xyzChart.data.datasets[0].data = [{ x: x, y: projectedYZ }];
  xyzChart.update();
}

// ================= PAYLOAD DOUGHNUT =================
new Chart(document.getElementById("payloadChart"), {
  type: 'doughnut',
  data: {
    datasets: [{
      data: [68, 32],
      backgroundColor: ['#00ff9c', '#1f2a48'],
      borderWidth: 0
    }]
  },
  options: {
    cutout: '75%',
    plugins: { legend: { display: false } }
  }
});

// ================= HUMIDITY DOUGHNUT =================
new Chart(document.getElementById("humidityChart"), {
  type: 'doughnut',
  data: {
    datasets: [{
      data: [58, 42],
      backgroundColor: ['#4cc9f0', '#1f2a48'],
      borderWidth: 0
    }]
  },
  options: {
    cutout: '75%',
    plugins: { legend: { display: false } }
  }
});
