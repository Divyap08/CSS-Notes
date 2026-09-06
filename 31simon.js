let gameSeq = [];
let userSeq = [];

let btns = ["pink","blue","purple","yellow"];  //for selecting random color
let started = false;
let level = 0;

let highScore = 0; // highest score
let h3 = document.querySelector("h3");

let h2 = document.querySelector("h2");  // for update level

//for start game by pressing any key
document.addEventListener("keypress", function() {
   if(started == false){
    console.log("started");
    started = true;

    levelUp();   // call for levelup game
   }
});


//function for the flash btn
function btnFlash(btn) {
   btn.classList.add("flash");

   //for remove that class
   setTimeout(function() {
    btn.classList.remove("flash");
   }, 250);
}


//function for the user btn flash
function btnuserFlash(btn) {
   btn.classList.add("userflash");

   //for remove that class
   setTimeout(function() {
    btn.classList.remove("userflash");
   }, 250);
}


//function for the levelup game
function levelUp() {
    userSeq = [];  // so  whenever level up userSeq will reset to empty
    level++;

    h2.innerText = `Level ${level}`;

    //  for random btn flash
    let randIdx = Math.floor(Math.random() * 3); 
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

   gameSeq.push(randColor);  //push randcolor in array
   console.log(gameSeq);

    btnFlash(randBtn);   // call for random btn flash

}

//function for check ans
function checkAns(idx) {
 
  if(userSeq[idx] === gameSeq[idx]){
   
   //if user press all color correctly
   if(userSeq.length == gameSeq.length){
      setTimeout(levelUp, 1000);
   }
  }else {
   h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br>Press any key to start Again!`;
   h3.innerHTML = `Highest score :${highScore}`;

   //for red background color
   document.querySelector("body").style.backgroundColor = "red";
   setTimeout(function(){
         document.querySelector("body").style.backgroundColor = "white";
   }, 150);

   reset();   // call to reset function
  }

}

//function for btn press by User
function btnuserPress() {
   // console.log(this);

   highScore = userSeq.length;

   let btn = this;
   btnuserFlash(btn);   // call 

   userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
   btn.addEventListener("click", btnuserPress);   //call for btnuserPress
}

// function for reset
function reset() {
   started = false;
   gameSeq = [];
   userSeq = [];
   level = 0;

}