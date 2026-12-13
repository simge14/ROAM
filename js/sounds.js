
const saveButtons = document.querySelectorAll(".save-button");
const savedCount = document.getElementById("savedCount");

let savedCards = JSON.parse(
    localStorage.getItem("roamSavedSounds") || "[]"
);

function updateSavedCards() {
    saveButtons.forEach(button => {
        const isSaved = savedCards.includes(button.dataset.save);

        button.classList.toggle("saved", isSaved);
        button.textContent = isSaved ? "Saved ✓" : "Save";
        button.setAttribute("aria-pressed", isSaved);
    });

    savedCount.textContent = savedCards.length;
}

saveButtons.forEach(button => {
    button.addEventListener("click", () => {
        const cardId = button.dataset.save;

        if (savedCards.includes(cardId)) {
            savedCards = savedCards.filter(id => id !== cardId);
        } else {
            savedCards.push(cardId);
        }

        localStorage.setItem(
            "roamSavedSounds",
            JSON.stringify(savedCards)
        );

        updateSavedCards();
    });
});

updateSavedCards();
