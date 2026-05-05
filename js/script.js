document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // 1. BOTÓN SUBIR
    // =========================
    const btnTop = document.getElementById("btnTop");

    if (btnTop) {
        window.addEventListener("scroll", () => {
            btnTop.style.display = window.scrollY > 200 ? "block" : "none";
        });

        btnTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // =========================
    // 2. ROTAR AL HACER CLICK
    // =========================
    const elementos = document.querySelectorAll(".rotar");

    elementos.forEach(el => {
        el.addEventListener("click", () => {

            el.style.transition = "none";
            el.style.transform = "rotate(0deg)";

            el.offsetHeight;

            el.style.transition = "transform 0.6s ease";
            el.style.transform = "rotate(360deg)";
        });
    });

    // =========================
    // 3. MODO CLARO / OSCURO
    // =========================
    const btnTheme = document.getElementById("btn-theme");

    if (btnTheme) {
        btnTheme.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            if (document.body.classList.contains("light-mode")) {
                btnTheme.textContent = "☀️";
            } else {
                btnTheme.textContent = "🌙";
            }

        });
    }

});