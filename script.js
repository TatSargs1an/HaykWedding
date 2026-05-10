const letterButton = document.getElementById("letterButton");
const letterPage = document.getElementById("letterPage");
const invitationPage = document.getElementById("invitationPage");
const revealElements = document.querySelectorAll(".reveal");
const weddingMusic = document.getElementById("weddingMusic");



letterButton.addEventListener("click", () => {
    weddingMusic.play();

    letterPage.classList.add("fade-out");

    setTimeout(() => {
        letterPage.classList.add("hidden");
        invitationPage.classList.remove("hidden");
        window.scrollTo(0, 0);
    }, 600);
});

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.25 }
);
const heartLine = document.querySelector(".heart-line");

const heartObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            heartLine.classList.add("draw");
        }
    });
}, { threshold: 0.4 });

heartObserver.observe(heartLine);
revealElements.forEach(element => observer.observe(element));