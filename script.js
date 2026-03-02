var numberToFind = 0;
var attempts = 10;
var gameOver = false;

//gera um número aleatório
numberToFind = parseInt(Math.random() * 100); 
console.log(numberToFind);



//Funções utilitárias
const getElement  = (id) => document.getElementById(id);
const invalidValue = (valor) => isNaN(valor) || valor < 0 || valor > 100;

//Obter valor chutado
const numberGuess = () => parseFloat(getElement('valor').value);


const uptadeInterface = () => {
    const object = getElement('dica');
    object.textContent = `Você possui ${attempts} tentativas restantes.`
}



function tryNumber(){

    
    const numberTry = numberGuess();

    if(gameOver){
        alert("O jogo já acabou! Atualize a página para jogar novamente.");
        return;
        
    }

    if (attempts <= 0) {
        alert("O jogo acabou! Recarregue a página para jogar de novo.");
        return;
    }

    if(invalidValue(numberTry)){
    
        alert("Número inválido. Você deve chutar um número entre 1 e 100");
        return;
    }
    
    if(numberTry > numberToFind ){

        attempts--;
        getElement('texto').textContent = `O número a ser encontrado é MENOR`;
        

    } else if(numberTry < numberToFind){

        attempts--;
        getElement('texto').textContent = `O número a ser encontrado é MAIOR`;

    } else{

        getElement('texto').textContent = `✅PARABÉNS! Você encontrou o número correto✅`;
        gameOver = true;
        return;

    }
    
     uptadeInterface();

    if(attempts === 0){

        getElement('texto').textContent = `❌Você perdeu! O número correto era ${numberToFind}❌`;
        return;
        
    }
    
}