const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
});

function handleSubmit(e) {
    e.preventDefault();
    const hint = document.getElementById("formHint");
    hint.textContent = "Listo ✅ (esto es demo). Si quieres que envíe correos de verdad, lo conectamos a Formspree/Netlify Forms.";
    e.target.reset();
    return false;
}
