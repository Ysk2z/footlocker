const cases = document.querySelectorAll(".case");
const button = document.getElementById("play");
const result = document.getElementById("result");

const prizes = ["❌","❌","👟","❌","❌","❌","❌","❌","❌"];

button.addEventListener("click", startGame);

function startGame(){

    let index = 0;
    let rounds = 0;
    let winner = Math.floor(Math.random()*9);

    const interval = setInterval(()=>{

        cases.forEach(c => c.classList.remove("active"));

        cases[index].classList.add("active");

        index++;

        if(index >= cases.length){
            index = 0;
            rounds++;
        }

        if(rounds > 3 && index === winner){

            clearInterval(interval);

            reveal(winner);

        }

    },80);

}

function reveal(i){

    cases[i].innerHTML = prizes[i];

    if(prizes[i] === "👟"){
        result.innerHTML = "🎉 Bravo ! Vous avez gagné !";
    }else{
        result.innerHTML = "❌ Perdu, réessayez !";
    }

}