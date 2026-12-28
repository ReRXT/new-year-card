
const container = document.querySelector(".hearts-container");
const winterScene = document.querySelector(".winter-scene");
const mainButton = document.querySelector(".mainButton");
const card = document.querySelector(".card");

const heart = document.createElement("div");
document.addEventListener("gesturestart", (event) => {
    event.preventDefault();
});

function createSnowflake()
{
    const snowflake = document.createElement("div");

    snowflake.textContent = "❄";
    snowflake.classList.add("snowflake");

    const position = Math.random() * 100;
    snowflake.style.left = position + "%";
    const Size = Math.random() * (40 - 15) + 15;
    if (Size < 22) {
        snowflake.classList.add("snowflake-small");
    }
    else if (Size > 33) {
        snowflake.classList.add("snowflake-large");
    }
    const TimeAni = Math.random() * (7 - 3) + 3;
    snowflake.style.fontSize = Size + "px";
    snowflake.style.animationDuration = TimeAni + "s";
    if (Size < 22) {
        snowflake.style.animationDuration = "4s";
    }
    else if (Size > 33) {
        snowflake.style.animationDuration = "10s";
    }
    const moveX = Math.random() * 200 - 100;
    snowflake.style.setProperty("--move-x", moveX + "px");
    snowflake.style.opacity = Math.random() * (1 - 0.3) + 0.3;
    container.appendChild(snowflake);
    snowflake.addEventListener("animationend", () => {
        snowflake.remove();
    });
}

setInterval(createSnowflake, 200);

const envelope = document.querySelector(".envelope");
const letter = document.querySelector(".letter");
let closeTimer;
envelope.addEventListener("click", () => {
    if (envelope.classList.contains("opened")) return;
    envelope.classList.toggle("opened");

    closeTimer = setTimeout(() => {
        envelope.classList.toggle("opened");
    }, 5000);
});

letter.addEventListener("click", () => {
    if (letter.classList.contains("expanded")) return;
    clearTimeout(closeTimer);
    letter.classList.add("expanded");
    setTimeout(() => {
        letter.classList.remove("expanded");
        setTimeout(() => {
            letter.style.bottom = "10px";
            letter.style.bottom = "10px";

            setTimeout(() => {
                envelope.classList.remove("opened");
                letter.style.bottom = "";
            }, 700);
        }, 1500)
    }, 5000);
});

const newYearCard = document.querySelector(".new-year-card");

mainButton.addEventListener("click", () => {
    card.classList.add("hidden");

    setTimeout(() => {
        winterScene.classList.add("show");
        newYearCard.classList.add("show");
    }, 700);
});

const auroraClick = document.querySelector(".aurora-click");

auroraClick.addEventListener("click", () => {
    winterScene.classList.add("aurora-active");

    document.querySelector(".quest-text").classList.add("hidden");

    setTimeout(() => {
        newYearCard.classList.add("show");
    }, 1000);
});