const result = document.getElementById("result");
var carw = document.getElementById("white");
var carr = document.getElementById("red");
var btncw = document.getElementById("branco");
var btncr = document.getElementById("vermelho");
var btns = document.getElementsByClassName("btn");

//carros
carw.addEventListener("click", alt_carw);
carr.addEventListener("click", alt_carr);
btncw.addEventListener("click", alt_carw);
btncr.addEventListener("click", alt_carr);
btns[0].addEventListener("click", rst);
btns[1].addEventListener("click", acelb);
btns[2].addEventListener("click", desacelb)

document.addEventListener("keydown", function(event){
    if(event.key === "ArrowUp")  {
        event.preventDefault();
        acelb();
    }
    if(event.key === "ArrowDown") {
        event.preventDefault();
        desacelb();
    }

});

//carro branco
function alt_carw() {
    result.textContent = "branco"
    document.body.style.backgroundColor = "white"
    document.body.style.color = "black"
    for (i = 0; i <= 2; i++) {
        btns[i].style.display = "block"
    }
    carselec = carw
}

//carro vermelho
function alt_carr() {
    result.textContent = "vermelho"
    document.body.style.backgroundColor = "red"
    document.body.style.color = "black"
    for (i = 0; i <= 2 ; i++) {
        btns[i].style.display = "block"
    }
    carselec = carr
}

//botao reset
function rst() {
    location.reload();
}

//botao acelerar
    function acelb(){
        if (carselec == carw){
        var top = parseInt(window.getComputedStyle(carselec).top)
        var height = parseInt(window.getComputedStyle(carselec).height)
        var left = parseInt(window.getComputedStyle(carselec).left)
        top = top - 1
        height = height - 1
        left = left + 1
        carselec.style.top = top + "px"
        carselec.style.height = height + "px"
        carselec.style.left = left + "px"
    }


    else{
        var top = parseInt(window.getComputedStyle(carselec).top)
        var height = parseInt(window.getComputedStyle(carselec).height)
        var left = parseInt(window.getComputedStyle(carselec).left)
        top = top - 1
        height = height - 1
        left = left - 1
        carselec.style.top = top + "px"
        carselec.style.height = height + "px"
        carselec.style.left = left + "px"
    }
    }


//botao desacelerar
function desacelb(){
    if(carselec == carw){ 
    var top = parseInt(window.getComputedStyle(carselec).top)
    var height = parseInt(window.getComputedStyle(carselec).height)
    var left = parseInt(window.getComputedStyle(carselec).left)
    top = top + 1
    height = height + 1
    left = left - 1
    carselec.style.top = top + "px"
    carselec.style.height = height + "px"
    carselec.style.left = left + "px"
    }

    else{
    var top = parseInt(window.getComputedStyle(carselec).top)
    var height = parseInt(window.getComputedStyle(carselec).height)
    var left = parseInt(window.getComputedStyle(carselec).left)
    top = top + 1
    height = height + 1
    left = left + 1
    carselec.style.top = top + "px"
    carselec.style.height = height + "px"
    carselec.style.left = left + "px"
    }
}