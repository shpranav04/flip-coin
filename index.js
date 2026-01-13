let heads = 0;
let tails = 0;
let coin = document.querySelector(".coin");
let flipBtn = document.querySelector("#flip-button");
let resetBtn = document.querySelector("#reset-button");
let headsCount = document.querySelector("#heads-count");
let tailsCount = document.querySelector("#tails-count");
let totalCount = document.querySelector("#total-count");
let lastResult = document.querySelector("#last-result");
const SPIN_DURATION = 2600;

flipBtn.addEventListener("click", () => {
    let i = Math.floor(Math.random() * 2);
    let outcome = "Heads";
    coin.style.animation = "none";
    lastResult.textContent = "Flipping...";
    lastResult.dataset.state = "spinning";
    if (i) {
        setTimeout(function () {
            coin.style.animation = `spin-heads ${SPIN_DURATION}ms forwards`;
        }, 100);
        heads++;
    } else {
        outcome = "Tails";
        setTimeout(function () {
            coin.style.animation = `spin-tails ${SPIN_DURATION}ms forwards`;
        }, 100);
        tails++;
    }
    setTimeout(() => {
        updateStats();
        lastResult.textContent = outcome;
        lastResult.dataset.state = outcome.toLowerCase();
    }, SPIN_DURATION);
    disableButton();
});

function updateStats() {
    headsCount.textContent = heads;
    tailsCount.textContent = tails;
    totalCount.textContent = `Total flips: ${heads + tails}`;
}

function disableButton() {
    flipBtn.disabled = true;
    setTimeout(function () {
        flipBtn.disabled = false;
    }, SPIN_DURATION);
}

resetBtn.addEventListener("click", () => {
    coin.style.animation = "none";
    heads = 0;
    tails = 0;
    updateStats();
    lastResult.textContent = "-";
    lastResult.dataset.state = "idle";
})
