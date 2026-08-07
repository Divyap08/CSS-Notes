const favSong = "Sitaare";

let guess = prompt("Guess my favorite song:)  ");

while(guess != favSong){
    if(guess == "quit"){
         console.log("You Quit.Bye");
         break;
    }
    guess = prompt("Wrong guess.Try Again: ");
}

if(guess == favSong){
    console.log("LOVE UHH! YOU GUESSED IT CORRECT!")
}

