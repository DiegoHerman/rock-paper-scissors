const body=document.querySelector("body");
const game=document.createElement("div");
const rock=document.createElement("button");
const paper=document.createElement("button");
const scissor=document.createElement("button");
const scoreList=document.createElement("ul");
const humanPoints=document.createElement("li");
const computerPoints=document.createElement("li");

const result=document.createElement("div");
const finScore=document.createElement("div");

game.appendChild(rock);
game.appendChild(paper);
game.appendChild(scissor);
 

body.appendChild(game);

let computerScore=0;
let humanScore=0;

scoreList.appendChild(humanPoints);
scoreList.appendChild(computerPoints);
body.appendChild(scoreList);
function updateScoreUI()
{
    humanPoints.textContent=`You: ${humanScore}`;
    computerPoints.textContent=`Computer: ${computerScore}`;
}

function computerChoice() {
    let randomInt=()=>{
        const min=1;
        const max=3;
        return Math.floor(Math.random()*(max-min+1))+min;
    }

    choice=randomInt();
    switch(choice){
        case 1: return "rock";
        case 2: return "paper";
        case 3: return "scissors";
        default: return "";
    }  

}

rock.textContent="ROCK";
rock.style.cursor="pointer";
rock.addEventListener("click",()=>{
    const computer=computerChoice();
    playRound("rock",computer);
});

paper.textContent="PAPER";
paper.style.cursor="pointer";
paper.addEventListener("click",()=>{
    const computer=computerChoice();
    playRound("paper",computer);
});

scissor.textContent="SCISSOR";
scissor.style.cursor="pointer";
scissor.addEventListener("click",()=>{
    const computer=computerChoice();
    playRound("scissors",computer);
});

function playRound(human,computer) {
    if(humanScore==5||computerScore==5)
    {
        if(humanScore==5)
        {
            finScore.textContent="YOU TAKE THE PRIZE!";
            body.appendChild(finScore);
            humanScore=0;
            computerScore=0;
        }
        else
        {
            finScore.textContent="COMPUTER TAKES THE PRIZE!";
            body.appendChild(finScore);
            humanScore=0;
            computerScore=0;
        }
        
    }
    else
    {
        if((human=="rock"&&computer=="scissors")||(human=="paper"&&computer=="rock")||(human=="scissors"&&computer=="paper"))
            {
                result.textContent=`Human chose ${human} and computer chose ${computer}, Human wins this round`;
                humanScore+=1;
                game.appendChild(result);
                updateScoreUI();
            }
            else if((human=="rock"&&computer=="rock")||(human=="paper"&&computer=="paper")||(human=="scissors"&&computer=="scissors"))
            {
                result.textContent="No one won this round!";
                game.appendChild(result);
                updateScoreUI();
            }
            else{
                result.textContent=`Human chose ${human} and computer chose ${computer}, Computer wins this round`;
                computerScore+=1;
                game.appendChild(result);
                updateScoreUI();
            }     
    }
}

