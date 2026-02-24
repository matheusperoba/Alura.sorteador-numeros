function sortear() {
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);
    if (de >= ate) {
        alert("O valor inicial deve ser menor que o valor final.");
        return;
    }

    let totalDisponivel = ate - de + 1;

    if (quantidade > totalDisponivel) {
        alert(`Só é possível sortear ${totalDisponivel} números diferentes nesse intervalo.`);
        return;
    }

    let sorteados = [];

    while (sorteados.length < quantidade) {
        let num = Math.floor(Math.random() * totalDisponivel) + de;

        if (!sorteados.includes(num)) {
            sorteados.push(num);
        }
    }

    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;
    console.log(sorteados);
    alterarStatusBotao();

    return sorteados;
}
function alterarStatusBotao() {
        let botao = document.getElementById('btn-reiniciar');
        if (botao.classList.contains("container__botao-desabilitado")) {
            botao.classList.remove('container__botao-desabilitado');
            botao.classList.add('container__botao');
        } else {
           botao.classList.remove('container__botao');
           botao.classList.add('container__botao-desabilitado');
        }
}
function reiniciar(){
   document.getElementById('quantidade').value = "";
   document.getElementById('de').value = "";
   document.getElementById('ate').value = "";
   document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
   alterarStatusBotao();
}