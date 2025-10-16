let computerScore=0;
let humanScore=0;

function ComputerChoice() {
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

function HumanChoice() {
    let choice=prompt("Choose either rock,paper or scissors");
    return choice.toLowerCase();
}

function playRound(human,computer) {
    do{
        if((human=="rock"&&computer=="scissors")||(human=="paper"&&computer=="rock")||(human=="scissors"&&computer=="paper"))
        {
            console.log(`Human chose ${human} and computer chose ${computer}, Human wins this round`);
            humanScore+=1;
        }
        else if((human=="rock"&&computer=="rock")||(human=="paper"&&computer=="paper")||(human=="scissors"&&computer=="scissors"))
        {
            console.log("No one won this round!");
            human=HumanChoice();
            computer=ComputerChoice();
            continue;
        }
        else{
            console.log(`Human chose ${human} and computer chose ${computer}, Computer wins this round`);
            computerScore+=1;
        }

        human=HumanChoice();
        computer=ComputerChoice();
    }while((humanScore!=5)&&(computerScore!=5))

    if(humanScore==5){
        console.log("Human wins!");
    }
    else{
        console.log("Computer wins!");
    }
}

const humanSelection=HumanChoice();
const computerSelection=ComputerChoice();

playRound(humanSelection,computerSelection);
