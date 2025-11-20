var lamp = document.getElementById("lamp");


lamp.addEventListener("click", function () {
    if (lamp.src.includes("assets/lamp_off.png")) {
        lamp.src = "assets/lamp_on.png";
        lamp.alt = "lampada acesa";
        document.body.style.background = "radial-gradient(circle, white 8%, yellow 100%)";
    } else {

        lamp.src = "assets/lamp_off.png";
        lamp.alt = "lampada apagada";
        document.body.style.background = "radial-gradient(circle, white 8%, black 100%)";

    }

});

//lamp.src = "assets/lamp_on.png";
//  lamp.alt = "lampada acesa";
// document.body.style.background = "radial-gradient(circle, white 8%, yellow 100%)";