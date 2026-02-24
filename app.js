let listaDeNumerosSorteados = [];

function exibirTextoNaTela(id, texto) {
    let campo = document.querySelector(`#${id}`);
    campo.innerHTML = texto;
}

function sortear() {
    let quantidade = Number(document.getElementById("quantidade").value);
    let de = Number(document.getElementById("de").value);
    let ate = Number(document.getElementById("ate").value);

    let sorteados = [];

    for (let i = 0; i < quantidade; i++) {
        let num = Math.floor(Math.random() * (ate - de + 1)) + de;
        sorteados.push(num);
    }

    exibirTextoNaTela('resultado', sorteados.join(', '));

    console.log(sorteados);
    return sorteados;
}