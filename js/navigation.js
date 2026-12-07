document.querySelectorAll(".lab-nav").forEach(nav => {
    const button = nav.querySelector("button");
    button.hidden = false;
    button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(open));
        button.querySelector("span").textContent = open ? "×" : "+";
    });
});
