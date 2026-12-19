const painel = document.querySelector("#painel");
const corFundo = document.querySelector("#corFundo");

function mudarCor() {
    painel.style.backgroundColor = corFundo.value;
}

corFundo.addEventListener("change", mudarCor);

const corFundo = document.querySelector("#corFundo");

function mudarCor() {
    document.body.style.backgroundColor = corFundo.value;
}

corFundo.addEventListener("change", mudarCor);