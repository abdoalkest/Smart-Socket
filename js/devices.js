document.addEventListener("DOMContentLoaded", () => {

    const switches = document.querySelectorAll(".switch input");
    const totalPowerEl = document.getElementById("totalPower");

    function updateTotalPower() {
        let total = 0;

        switches.forEach(sw => {
            const card = sw.closest(".device-card");
            const power = parseInt(card.getAttribute("data-power"));

            if (sw.checked) {
                total += power;
            }
        });

        if (totalPowerEl) {
            totalPowerEl.innerText = total + " W";
        }
    }

    // ===== DEVICE STATE =====
    document.querySelectorAll(".device-card").forEach(card => {

        const toggle = card.querySelector("input[type='checkbox']");
        const statusText = card.querySelector(".status-text strong");
        const deviceName = card.querySelector("h3").textContent.trim();

        if (!card.dataset.originalStatus) {
            card.dataset.originalStatus = statusText.textContent;
        }

        // load state
        const savedState = localStorage.getItem('device_' + deviceName);
        if (savedState !== null) {
            toggle.checked = (savedState === 'true');
        }

        updateUI(card);

        toggle.addEventListener("change", function () {
            localStorage.setItem('device_' + deviceName, this.checked);
            updateUI(card);
            updateTotalPower();
        });
    });

    function updateUI(card) {
        const toggle = card.querySelector("input[type='checkbox']");
        const statusText = card.querySelector(".status-text strong");
        const originalLabel = card.dataset.originalStatus;

        if (toggle.checked) {
            statusText.textContent = originalLabel;
            statusText.style.color = "#5ffcff";
            card.style.opacity = "1";
        } else {
            statusText.textContent = "OFF";
            statusText.style.color = "#ff4d4d";
            card.style.opacity = "0.7";
        }
    }

    // أول تحميل
    updateTotalPower();

});