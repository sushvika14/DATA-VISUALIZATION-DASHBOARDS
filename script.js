const themeToggle = document.getElementById("themeToggle");
const toggleIcon = themeToggle.querySelector(".toggle-icon");
const toggleText = themeToggle.querySelector(".toggle-text");

const chartPalette = {
  blue: "#2563eb",
  teal: "#14b8a6",
  amber: "#f59e0b",
  rose: "#f43f5e",
  violet: "#8b5cf6",
  green: "#22c55e",
  slate: "#64748b"
};

let charts = [];

function isDarkMode() {
  return document.body.classList.contains("dark-theme");
}

function chartTextColor() {
  return isDarkMode() ? "#dbe7fb" : "#334155";
}

function chartGridColor() {
  return isDarkMode() ? "rgba(148, 163, 184, 0.18)" : "rgba(100, 116, 139, 0.18)";
}

function commonChartOptions(extraOptions = {}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: chartTextColor(),
          usePointStyle: true,
          boxWidth: 8,
          boxHeight: 8,
          font: {
            family: "Inter",
            weight: "600"
          }
        }
      },
      tooltip: {
        backgroundColor: isDarkMode() ? "#0f172a" : "#172033",
        padding: 12,
        titleFont: { family: "Inter", weight: "800" },
        bodyFont: { family: "Inter", weight: "600" }
      }
    },
    scales: extraOptions.scales ?? {
      x: {
        ticks: { color: chartTextColor(), font: { family: "Inter" } },
        grid: { color: chartGridColor() }
      },
      y: {
        beginAtZero: true,
        ticks: { color: chartTextColor(), font: { family: "Inter" } },
        grid: { color: chartGridColor() }
      }
    },
    ...extraOptions
  };
}

function createGradient(ctx, color) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, `${color}66`);
  gradient.addColorStop(1, `${color}08`);
  return gradient;
}

function destroyCharts() {
  charts.forEach((chart) => chart.destroy());
  charts = [];
}

function buildCharts() {
  destroyCharts();

  const monthlySales = document.getElementById("monthlySalesChart");
  const yearlyRevenue = document.getElementById("yearlyRevenueChart");
  const profitGrowth = document.getElementById("profitGrowthChart");

  charts.push(new Chart(monthlySales, {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [{
        label: "Sales ($K)",
        data: [58, 64, 72, 69, 84, 91, 104, 112, 98, 121, 134, 148],
        backgroundColor: chartPalette.blue,
        borderRadius: 8,
        maxBarThickness: 38
      }]
    },
    options: commonChartOptions()
  }));

  charts.push(new Chart(document.getElementById("productCategoriesChart"), {
    type: "pie",
    data: {
      labels: ["Electronics", "Furniture", "Software", "Apparel", "Services"],
      datasets: [{
        data: [34, 21, 18, 15, 12],
        backgroundColor: [
          chartPalette.blue,
          chartPalette.teal,
          chartPalette.amber,
          chartPalette.rose,
          chartPalette.violet
        ],
        borderColor: isDarkMode() ? "#172033" : "#ffffff",
        borderWidth: 4
      }]
    },
    options: commonChartOptions({
      scales: {},
      cutout: 0
    })
  }));

  charts.push(new Chart(yearlyRevenue, {
    type: "line",
    data: {
      labels: ["2022", "2023", "2024", "2025", "2026"],
      datasets: [{
        label: "Revenue ($M)",
        data: [0.72, 0.88, 1.02, 1.11, 1.24],
        borderColor: chartPalette.teal,
        backgroundColor: "rgba(20, 184, 166, 0.12)",
        borderWidth: 3,
        pointRadius: 5,
        pointBackgroundColor: chartPalette.teal,
        tension: 0.38
      }]
    },
    options: commonChartOptions()
  }));

  charts.push(new Chart(document.getElementById("customerRegionsChart"), {
    type: "doughnut",
    data: {
      labels: ["North America", "Europe", "Asia-Pacific", "Latin America", "Middle East"],
      datasets: [{
        data: [42, 24, 19, 9, 6],
        backgroundColor: [
          chartPalette.blue,
          chartPalette.green,
          chartPalette.amber,
          chartPalette.rose,
          chartPalette.slate
        ],
        borderColor: isDarkMode() ? "#172033" : "#ffffff",
        borderWidth: 4,
        hoverOffset: 10
      }]
    },
    options: commonChartOptions({
      scales: {},
      cutout: "62%"
    })
  }));

  const profitCtx = profitGrowth.getContext("2d");
  charts.push(new Chart(profitGrowth, {
    type: "line",
    data: {
      labels: ["Q1 2024", "Q2 2024", "Q3 2024", "Q4 2024", "Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "Q1 2026", "Q2 2026"],
      datasets: [{
        label: "Profit ($K)",
        data: [74, 82, 96, 102, 115, 138, 149, 168, 196, 224],
        borderColor: chartPalette.amber,
        backgroundColor: createGradient(profitCtx, chartPalette.amber),
        borderWidth: 3,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: chartPalette.amber,
        tension: 0.38
      }]
    },
    options: commonChartOptions()
  }));
}

function applyTheme(theme) {
  const dark = theme === "dark";
  document.body.classList.toggle("dark-theme", dark);
  toggleIcon.textContent = "Mode";
  toggleText.textContent = dark ? "Light" : "Dark";
  localStorage.setItem("sales-dashboard-theme", theme);
  buildCharts();
}

themeToggle.addEventListener("click", () => {
  applyTheme(isDarkMode() ? "light" : "dark");
});

const savedTheme = localStorage.getItem("sales-dashboard-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);
