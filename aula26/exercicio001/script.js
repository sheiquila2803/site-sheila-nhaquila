function recomendarFilme() {

    let tipo = document.querySelector("#tipo").value;

    let resultado = document.querySelector("#resultado");

    if (tipo == "acao") {

        resultado.innerHTML = "Recomendamos: Vingadores: Guerra Infinita e Homem de Aço!";
                                

    } else if (tipo == "animacao") {

        resultado.innerHTML = "Recomendamos: Toy Story e Bob Esponja!";

    } else if (tipo == "biblico") {

        resultado.innerHTML = "Recomendamos: A Paixão de Cristo!";

    } else {

        resultado.innerHTML = "Por favor, escolhe um tipo de filme.";

    }
}