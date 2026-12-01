// ===== MENSAGEM DE BOAS-VINDAS =====

const welcomeModal = document.getElementById("welcomeModal");
const welcomeButton = document.getElementById("welcomeButton");
const closeModalButton = document.getElementById("closeModal");

function closeWelcomeModal() {
    welcomeModal.hidden = true;
    document.body.classList.remove("modal-open");
}

function openWelcomeModal() {
    welcomeModal.hidden = false;
    document.body.classList.add("modal-open");
}

document.addEventListener("DOMContentLoaded", () => {
    openWelcomeModal();
    welcomeButton.focus();
});

welcomeButton.addEventListener("click", () => {
    closeWelcomeModal();
});

closeModalButton.addEventListener("click", closeWelcomeModal);

welcomeModal.addEventListener("click", (event) => {
    if (event.target === welcomeModal) {
        closeWelcomeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !welcomeModal.hidden) {
        closeWelcomeModal();
    }
});
