document.addEventListener("DOMContentLoaded", () => {


    const form = document.getElementById("smartForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            window.location.href = "Private_Pages.html";
        });
    }


    const deviceForm = document.getElementById("deviceForm");

    if (deviceForm) {
        deviceForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const inputs = deviceForm.querySelectorAll("input, select, textarea");
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                }
            });

            if (isValid) {
                window.location.href = "dashboard.html";
            } else {
                alert("Please fill all fields ⚠️");
            }
        });
    }



const overlay = document.getElementById("overlay");
const modals = document.querySelectorAll(".modal");


function openModal(id) {
    const modal = document.getElementById(id);

    modals.forEach(m => {
        m.classList.remove("active");
        m.style.display = "none";
    });

    overlay.style.display = "block";
    modal.style.display = "flex";

    setTimeout(() => {
        overlay.classList.add("active");
        modal.classList.add("active");
    }, 10);
}


function closeAll(callback) {
    overlay.classList.remove("active");

    modals.forEach(modal => {
        modal.classList.remove("active");
    });

    setTimeout(() => {
        overlay.style.display = "none";

        modals.forEach(modal => {
            modal.style.display = "none";
        });

        if (callback) callback();

    }, 300);
}


function handleSignupClick(event) {
    event.preventDefault();

    closeAll(() => {
        const target = document.getElementById("Login_IN");

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
        closeAll();
    }
});


document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeAll();
    }
});

window.openSignUp = () => openModal("Sign_Up");
window.openLogin = () => openModal("Login");
window.openForgot = () => openModal("forgotModal");
window.openReset = () => openModal("resetModal");

window.closeAll = closeAll;
window.handleSignupClick = handleSignupClick;




    document.querySelectorAll(".device-card").forEach(card => {
        const checkbox = card.querySelector("input[type='checkbox']");
        const statusText = card.querySelector(".status-text strong");

        if (!checkbox || !statusText) return;

        function updateStatus() {


            if (statusText.textContent === "RECORDING" || statusText.textContent === "STOPPED") {
                if (checkbox.checked) {
                    statusText.textContent = "RECORDING";
                    statusText.className = "on";
                } else {
                    statusText.textContent = "STOPPED";
                    statusText.className = "off";
                }
                return;
            }

            if (checkbox.checked) {
                statusText.textContent = "ON";
                statusText.className = "on";
            } else {
                statusText.textContent = "OFF";
                statusText.className = "off";
            }
        }

        updateStatus();
        checkbox.addEventListener("change", updateStatus);
    });

});