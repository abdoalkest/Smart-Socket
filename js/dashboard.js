document.addEventListener("DOMContentLoaded", () => {

    // ===== DATA =====
    const dataSets = {
        daily: [10, 20, 15, 25, 30, 28, 35],
        weekly: [120, 150, 180, 200],
        monthly: [500, 700, 650, 800, 900]
    };

    // ===== LINE CHART =====
    const lineCtx = document.getElementById("lineChart");

    const lineChart = new Chart(lineCtx, {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                label: "Energy Usage",
                data: [],
                borderColor: "#00f2ff",
                backgroundColor: "rgba(0,242,255,0.1)",
                tension: 0.4,
                fill: true
            }]
        }
    });

    // ===== BAR =====
    const barChart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: ['AC', 'TV', 'Fridge', 'Fan'],
            datasets: [{
                label: "Devices",
                data: [300, 150, 400, 100],
                backgroundColor: "#00f2ff"
            }]
        }
    });

    // ===== PIE =====
    const pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: ['AC', 'TV', 'Fridge', 'Others'],
            datasets: [{
                data: [40, 20, 25, 15]
            }]
        }
    });

    // ===== UPDATE =====
    function updateDashboard(type) {
        const data = dataSets[type];
        if (!data) return;

        lineChart.data.labels = data.map((_, i) => i + 1);
        lineChart.data.datasets[0].data = data;
        lineChart.update();

        const total = data.reduce((a, b) => a + b, 0);

        document.getElementById("total").innerText = total + " kWh";
        document.getElementById("bill").innerText = "$" + (total * 0.15).toFixed(2);
    }

    // ===== SELECT =====
    const select = document.getElementById("viewSelect");

    if (select) {
        select.addEventListener("change", (e) => {
            updateDashboard(e.target.value);
        });
    }

    // start
    updateDashboard("daily");

});