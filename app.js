
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("form-contato");
    const emailInput = document.getElementById("email");

    form.addEventListener("submit", function(evento) {
        const emailValor = emailInput.value.trim();
        if (emailValor === "") {
            evento.preventDefault(); 
            alert("Por favor, preencha o campo de email antes de enviar.");
            emailInput.focus();
        }
    
    });

});