let number = document.getElementById("guess-no");
let button = document.getElementById("guess-btn");
let screen = document.querySelector(".screen");
let random = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let maxattempts = 10;



button.addEventListener("click", (e)=>{
    e.preventDefault();

    let value = number.value.trim();

    if(value === ""){
        screen.textContent = "Please enter a number for game";
    }


    let user = parseInt(value);
    attempts++;

    if(attempts <= maxattempts){
    if(user === random){
        screen.textContent = `You wins this match and guess this ${random} no in ${attempts} attempts \n Ends of This Game`;
        random = Math.floor(Math.random() * 100) + 1;
        attempts = 0;
    }

    else if(user > random){
        screen.textContent = "Lower Number Please";
    }
    else{
        screen.textContent = "Higher Number Please";
    }
    }
    else {
        screen.textContent = ` Game Over! The number was ${random}.`;
    }

    number.value = "";

});









// Welcome to My First Number Guessing Game here you will got chance to guess a number which already decided if you guess it higher than number display show you a message to try lower number please if your number will be lower than display show you a message to try higher number please and if you guess it correctly then display give you a message that you wins this match and guess it it in () attempts. Here you got maximum 10 chance to play this game.

