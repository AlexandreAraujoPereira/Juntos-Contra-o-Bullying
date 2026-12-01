// ===== FORMULÁRIO DE CONTATO =====

const contactForm = document.getElementById("contactForm");
const formNotice = document.getElementById("formNotice");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const reason = document.getElementById("contactReason").value;

        const message = document
            .getElementById("contactMessage")
            .value
            .trim();

        formNotice.hidden = true;
        formNotice.classList.remove("form-error");
        formNotice.textContent = "";

        if (!reason || !message) {
            formNotice.textContent =
                "Por favor, preencha todos os campos.";

            formNotice.classList.add("form-error");
            formNotice.hidden = false;

            formNotice.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

            return;
        }

         formNotice.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        return;
    }

    // MOSTRA A MENSAGEM DE CONFIRMAÇÃO.
    formNotice.textContent =
        "ALGUÉM VAI ENTRAR EM CONTATO COM VC EM 5 MIN";

    formNotice.classList.remove("form-error");
    formNotice.hidden = false;

    // Leva a caixa de confirmação até a área visível.
    formNotice.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

            block: "nearest"
        });
    });
}
