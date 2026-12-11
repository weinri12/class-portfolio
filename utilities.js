// Add event listener for scroll reveal (AI)
window.onload = function() {
    ScrollReveal().reveal('.content', { delay: 100 });

}
// Add event listener for theme toggle (AI assist with modification)
document.addEventListener("DOMContentLoaded", function() {
    const themeToggle = document.getElementById("theme-toggle");
    const isDarkMode = localStorage.getItem("theme") === "dark";

    document.body.classList.toggle("dark-mode", isDarkMode);
    themeToggle.checked = isDarkMode;

    themeToggle.addEventListener("change", function() {
        const theme = themeToggle.checked ? "dark" : "light";
        document.body.classList.toggle("dark-mode", themeToggle.checked);
        localStorage.setItem("theme", theme);
    });
});

