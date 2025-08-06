var h = new Date();
var hora = h.getHours();
var min = h.getMinutes();
var res = window.document.getElementById("resultado")


if (hora <= 12) {
    res.innerHTML = "Bom dia! Agora são " + hora + " horas e " + min + (" minutos.")
    window.document.getElementById("Imagem").src = "IMG/Amanhecer.jpg";
    window.document.body.style.backgroundColor = "#D6D58E";
} else if (hora > 12 && hora < 18) {
    res.innerHTML = "Boa tarde! Agora são " + hora + " horas e " + min + (" minutos.")
    window.document.getElementById("Imagem").src = "IMG/Tarde.jpg";
    window.document.body.style.backgroundColor = "#9FC131";
    window.document.getElementById("titulo").style.color = "#005C53";
} else {
    res.innerHTML = "Boa noite! Agora são " + hora + " horas e " + min + (" minutos.")
    window.document.getElementById("Imagem").src = "IMG/Noite.jpg";
    window.document.body.style.backgroundColor = "#005C53";
    window.document.getElementById("titulo").style.color = "#9FC131";
}