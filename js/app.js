let jogosAlugados = 1;

function alterarStatus(id){
    let divisao = document.getElementById(`game-${id}`);
    let imagem = divisao.querySelector('.dashboard__item__img');
    let botao = divisao.querySelector('.dashboard__item__button');
    let nome = divisao.querySelector('.dashboard__item__name');
    if(imagem.classList.contains('dashboard__item__img--rented')){
        if(confirmacao(nome.textContent)){
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
            jogosAlugados -= 1;
        }
    }
    else{
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        jogosAlugados += 1;
    }
}

function quantidadeDeJogosAlugados(){
    console.log(jogosAlugados);
}

function confirmacao(nome){
    let input = prompt(`Escreva o nome do jogo (${nome}) para confirmar devolução:`);
    if(nome.toUpperCase() == input.toUpperCase()){
        return true;
    }
    return false;
}