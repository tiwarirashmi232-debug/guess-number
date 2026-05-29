const max=prompt("Enter the maximum number");
//console.log(max);

const random=Math.floor(Math.random()*max)+1;

//console.log(random);
let guess=prompt("Guess the number");


while(true){
    if(guess=="quit"){
     console.log("You quit the game");
     break;
    }

    if(guess==random){
        guess=prompt("Congratulations! You guessed the number");
        break;
    }
    else if(guess<random){
        guess=prompt("Hint:Your guess is smaller than the actual number! Please try again");
    }
    else{
        guess=prompt("Hint:Your guess is greater than the actual number!Please try again");
    }
}