const colorsContainer = document.querySelector(".colors");
const gridContainer = document.querySelector(".grid");
const checkContainer = document.querySelector(".check");
const solutionContainer = document.querySelector(".solution");
const startBtn = document.querySelector(".start-btn");

const colors = ["red", "blue", "green", "yellow", "orange", "purple"];

const colorBtns = () => {
    for (let i = 0; i < colors.length; i++) {
        const colorSlot = document.createElement("button");
        colorSlot.classList.add("color-slot");
        colorSlot.style.backgroundColor = colors[i];
        colorsContainer.appendChild(colorSlot);
    };
};
colorBtns();


for (let i = 0; i < 10; i++) {
    const row  = document.createElement("div");
    row.classList.add("row");
    gridContainer.appendChild(row);
    for (let j = 0; j < 4; j++) {
        const slot = document.createElement("div");
        slot.classList.add("slot");
        row.appendChild(slot);
    };
};

const checkSlots = () => {
    for (let i = 0; i < 10; i++) {
        const checkRow  = document.createElement("div");
        checkRow.classList.add("check-row");
        checkContainer.appendChild(checkRow);
        for (let j = 0; j < 4; j++) {
            const checkSlot = document.createElement("div");
            checkSlot.classList.add("check-slot");
            checkRow.appendChild(checkSlot);
        };
    };
};
checkSlots();

const solutionSlots = () => {
    for (let i = 0; i < 4; i++) {
        const solSlot = document.createElement("div");
        solSlot.classList.add("solution-slot");
        solutionContainer.appendChild(solSlot);
    };
};
solutionSlots();

let currentRow = 0;
let currentSlot = 0;
let slots = [];
let checkRows = [];
let colorSlot = [];
let solSlot = [];
const win = document.querySelector(".win");
const lost = document.querySelector(".lost");

const startGame = () => {
    slots = document.querySelectorAll(".slot");
    checkRows = document.querySelectorAll(".check-row");
    colorSlot = document.querySelectorAll(".color-slot");
    solSlot = document.querySelectorAll(".solution-slot");

    startBtn.addEventListener("click", () => {
        win.classList.add("hide");
        lost.classList.add("hide");
        solutionContainer.classList.add("hide");

        currentRow = 0;
        currentSlot = 0;
        
        Array.from(slots).map(slot => slot.style.backgroundColor = "");
        const checkSlots = document.querySelectorAll(".check-slot");
        Array.from(checkSlots).map(slot => slot.style.backgroundColor = "grey");
        
        const solSlot = document.querySelectorAll(".solution-slot");
        for (let i = 0; i < solSlot.length; i++) {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            solSlot[i].style.backgroundColor = randomColor;
        };
    });

    colorSlot.forEach(color => {
        color.addEventListener("click", () => {
            if (currentRow >= 10 || currentSlot >= 4) {
                return;
            }

            const colorStyle = color.style.backgroundColor;

            const index = currentRow * 4 + currentSlot;
            slots[index].style.backgroundColor = colorStyle;
            currentSlot++;

            if (currentSlot >= 4) {
                checkLine(currentRow);
                currentSlot = 0;
                currentRow++;
            };
            
            if (currentRow === 10) {
                if (win.classList.contains("hide")) {
                lost.classList.remove("hide");
                solutionContainer.classList.remove("hide");
                }
            }
        });
    });
};

const checkLine = (rowIndex) => {

    const solutionColors = Array.from(solSlot).map(slot => slot.style.backgroundColor);
    const playerColors = [];

    for (let i = 0; i < 4; i++) {
        const index = rowIndex * 4 + i;
        playerColors.push(slots[index].style.backgroundColor);
    };

    const checkRowSlots = checkRows[rowIndex].querySelectorAll(".check-slot");

    let checkNb = 0;
    for (let i = 0; i < 4; i++) {
        if (playerColors[i] === solutionColors[i]) {
            checkRowSlots[i].style.backgroundColor = "black";
            checkNb++;
            solutionColors[i] = null;
            playerColors[i] = null;
        };
    };
    if (checkNb === 4) {
        win.classList.remove("hide");
        solutionContainer.classList.remove("hide");
    };

    for (let i = 0; i < 4; i++) {
        if (playerColors[i] && solutionColors.includes(playerColors[i])) {
            checkRowSlots[i].style.backgroundColor = "white";
            const solIndex = solutionColors.indexOf(playerColors[i]);
            solutionColors[solIndex] = null;
            playerColors[i] = null;
        };
    };
};

startGame();