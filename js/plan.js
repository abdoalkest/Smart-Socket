document.addEventListener("DOMContentLoaded", function() {
            const modal = document.getElementById("paymentModal");
            const openBtn = document.getElementById("openPayment");
            const closeBtn = document.querySelector(".close-modal");

            openBtn.onclick = () => {
                modal.style.display = "block";
                document.body.style.overflow = "hidden";
            }

            closeBtn.onclick = () => {
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            }

            window.onclick = (e) => {
                if (e.target == modal) {
                    modal.style.display = "none";
                    document.body.style.overflow = "auto";
                }
            }

            document.getElementById("checkoutForm").onsubmit = (e) => {
                e.preventDefault();
                alert("Subscription received successfully!");
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });

function toggleSection(buttonId, sectionId) {
    const button = document.getElementById(buttonId);
    const section = document.getElementById(sectionId);

    if (!button || !section) return;

    button.addEventListener("click", () => {
        const isHidden = window.getComputedStyle(section).display === "none";

        if (isHidden) {
            section.style.display = "block";
            button.textContent = "Show Less";
        } else {
            section.style.display = "none";
            button.textContent = "See More";
        }
    });
}

toggleSection('toggleDevices', 'moreDevices');