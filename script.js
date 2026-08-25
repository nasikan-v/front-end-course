// Таймер відліку

let time = 85;

const timer = document.querySelector("#timer");

function renderTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    timer.textContent = `${minutes}:${seconds}`;
}

renderTimer();

const interval = setInterval(() => {
    time -= 1;

    renderTimer();

    if (time === 0) {
        clearInterval(interval);
    }
}, 1000);