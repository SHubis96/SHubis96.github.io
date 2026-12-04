const facts = [
  "A hockey game has three 20-minute periods.",
  "Each team has six players on the ice: one goalie and five skaters.",
  "The NHL has 32 teams in the United States and Canada.",
  "The Bruins played the first NHL game in the United States on December 1, 1924.",
  "A win is worth 2 points in the standings, and an overtime loss is worth 1."
];

let currentFact = 0; 

const button = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

if (button) {
    button.addEventListener("click", function () {
        factText.textContent = facts[currentFact];
        currentFact = currentFact + 1;
        if (currentFact === facts.length) {
            currentFact = 0;
        }
    });
}

const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value;
        message.textContent = "Thanks, " + name + "! Your message has been sent.";
        message.classList.remove("d-none");
        form.reset();
    });
}