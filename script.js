// =====================================================
// JUNTOS CONTRA O BULLYING
// SCRIPT PRINCIPAL
// =====================================================


// =====================================================
// MODAL DE BOAS-VINDAS
// =====================================================

const welcomeModal = document.getElementById("welcomeModal");
const welcomeButton = document.getElementById("welcomeButton");
const closeModalButton = document.getElementById("closeModal");

function openWelcomeModal() {
    if (!welcomeModal) return;

    welcomeModal.hidden = false;
    document.body.classList.add("modal-open");
}

function closeWelcomeModal() {
    if (!welcomeModal) return;

    welcomeModal.hidden = true;
    document.body.classList.remove("modal-open");
}


// Botão "Vamos espalhar o respeito!"
// Fecha o modal e permanece no início da página.
if (welcomeButton) {
    welcomeButton.addEventListener("click", () => {
        closeWelcomeModal();
    });
}


// Botão "Fechar mensagem"
if (closeModalButton) {
    closeModalButton.addEventListener("click", () => {
        closeWelcomeModal();
    });
}


// Fechar o modal pressionando ESC
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        welcomeModal &&
        !welcomeModal.hidden
    ) {
        closeWelcomeModal();
    }
});


// Abre o modal quando a página é carregada
openWelcomeModal();


// =====================================================
// MENU MOBILE
// =====================================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );
    });


    // Fecha o menu quando um link é clicado
    const navigationLinks =
        navigation.querySelectorAll("a");

    navigationLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });
}


// =====================================================
// ANO AUTOMÁTICO NO RODAPÉ
// =====================================================

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


// =====================================================
// FORMULÁRIO DE CONTATO
// =====================================================

const contactForm =
    document.getElementById("contactForm");

const formNotice =
    document.getElementById("formNotice");


if (contactForm && formNotice) {

    contactForm.addEventListener("submit", (event) => {

        // Impede o navegador de recarregar a página
        event.preventDefault();


        const reason =
            document.getElementById("contactReason").value;


        const message =
            document
                .getElementById("contactMessage")
                .value
                .trim();


        // Limpa a mensagem anterior
        formNotice.hidden = true;

        formNotice.classList.remove(
            "form-error"
        );

        formNotice.textContent = "";


        // =================================================
        // VALIDAÇÃO
        // =================================================

        if (!reason || !message) {

            formNotice.textContent =
                "Por favor, preencha todos os campos.";

            formNotice.classList.add(
                "form-error"
            );

            formNotice.hidden = false;


            formNotice.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

            return;
        }


        // =================================================
        // MENSAGEM DE SUCESSO
        // =================================================

        formNotice.textContent =
            "ALGUÉM VAI ENTRAR EM CONTATO COM VC EM 5 MIN";

        formNotice.classList.remove(
            "form-error"
        );

        formNotice.hidden = false;


        // Mostra a mensagem abaixo do botão
        formNotice.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

}


