function registerTournament(name) {
    localStorage.setItem("tournament", name);
    window.location.href = "register.html";
}

window.onload = function () {
    const field = document.getElementById("tournamentField");
    if (field) {
        field.value = localStorage.getItem("tournament") || "";
    }
};

function submitForm() {
    alert("Registration successful!");
    return true;
}

function filterTournaments() {
    const filter = document.getElementById("filter").value;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const game = card.getAttribute("data-game");
        card.style.display =
            filter === "all" || game === filter ? "block" : "none";
    });
}

function searchTournaments() {
    const input = document.getElementById("searchBar").value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(input) ? "block" : "none";
    });
}