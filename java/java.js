document.addEventListener("DOMContentLoaded", () => {

    const btnTema = document.querySelector(".moon");
    const icone = btnTema ? btnTema.querySelector("i") : null;
    const banner = document.querySelector("#banner-img");

    // --- GERENCIAMENTO DE TEMA ---
    function aplicarTema(isDark) {
        if (isDark) {
            document.body.classList.add("dark-theme");
            document.body.classList.remove("light-theme");

            if (icone) {
                icone.classList.remove("ph-cloud-moon");
                icone.classList.add("ph-sun");
            }
        } else {
            document.body.classList.add("light-theme");
            document.body.classList.remove("dark-theme");

            if (icone) {
                icone.classList.remove("ph-sun");
                icone.classList.add("ph-cloud-moon");
            }
        }
    }

    let temaSalvo = localStorage.getItem("temaEscuro");
    let darkMode = temaSalvo === "true";

    aplicarTema(darkMode);

    function trocarTema() {
        darkMode = !darkMode;
        localStorage.setItem("temaEscuro", darkMode);
        aplicarTema(darkMode);
    }

    if (btnTema) {
        btnTema.addEventListener("click", trocarTema);
    }

    // --- CARROSSEL DO BANNER ---
    if (banner) {
        const imagens = [
            "img/amd1.jpg",
            "img/nvidia2.jpg",
            "img/amd2.jpg",
            "img/nvidia3.jpg",
            "img/amd3.jpg"
        ];

        let index = 0;

        setInterval(() => {
            banner.style.opacity = 0;

            setTimeout(() => {
                index = (index + 1) % imagens.length;
                banner.src = imagens[index];
                banner.style.opacity = 1;
            }, 300);
        }, 3000);
    }

    // --- MENU SIDEBAR ---
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    // Abre e fecha ao clicar no botão hambúrguer
    if (menuBtn && sidebar) {
        menuBtn.addEventListener("click", () => {
            sidebar.classList.toggle("active");
        });
    }

    // Fecha a sidebar automaticamente ao clicar em qualquer link dela
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (sidebar) {
                sidebar.classList.remove("active");
            }
        });
    });

}); // Fim do DOMContentLoaded