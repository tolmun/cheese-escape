const backgroundMusic = new Audio('sounds/ratEncounter.mp3');

backgroundMusic.volume = 0.2;
backgroundMusic.loop = true;

function startMusic() {
    backgroundMusic.play().then(() => {
        window.removeEventListener("click", startMusic);
        window.removeEventListener("keydown", startMusic);
    }).catch(console.error);
}

window.addEventListener("click", startMusic);
window.addEventListener("keydown", startMusic);

const cheeseEatSound = new Audio('sounds/RatEatCheese.mp3');
const meow1 = new Audio('sounds/meow1.mp3'),
    meow2 = new Audio('sounds/meow2.mp3'),
    meow3 = new Audio('sounds/meow3.mp3');
const piano = new Audio('sounds/pianoMan.mp3');

function cheeseEatSfx() {
    cheeseEatSound.volume = 0.3;
    cheeseEatSound.play();
}

function meowSfx() {
    meow3.volume = 0.4
    meow3.play();
}

function stopSound() {
    backgroundMusic.volume = 0.0;
}

function pianoMan() {
    piano.volume = 0.4;
    piano.play();
}
