var display = document.getElementById("display");
var btn = document.getElementsByClassName("btn");

document.addEventListener("keydown", function(event) {
    for (var i = 0; i < btn.length; i++) {
        if (btn[i].textContent === event.key) {
            btn[i].style.backgroundImage = "linear-gradient(gray, green)";
        }
    }

    if (event.key === "Backspace") {
        backspace();
    } else if (event.key === "Enter") {
        calculate();
    } else {
        const teclasValidas = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "/", "*", "-", "+"];
        if (teclasValidas.includes(event.key)) {
            pressed(event.key);
        }
    }
});

document.addEventListener("keyup", function(event) {
    for (var i = 0; i < btn.length; i++) {
        if (btn[i].textContent === event.key) {
            btn[i].style.backgroundImage = "linear-gradient(gray, black)";
        }
    }
});

for (var i = 0; i < btn.length; i++) {

    btn[i].addEventListener("mousedown", function(event) {
        this.style.backgroundImage = "linear-gradient(gray, green)";
    });

    btn[i].addEventListener("mouseup", function() {
        this.style.backgroundImage = "linear-gradient(gray, black)";
    });

    btn[i].addEventListener("mouseleave", function() {
        this.style.backgroundImage = "linear-gradient(gray, black)";
    });
} 

function pressed(valor) {
    display.textContent += valor;
}

function backspace() {
    display.textContent = display.textContent.slice(0, -1);
}

function clearAll() {
    display.textContent = "";
}

function calculate() {
    try {
        display.textContent = eval(display.textContent);
    } catch (e) {
        display.textContent = "Erro";
    }
}