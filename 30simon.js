let gameSeq = [];
let userSeq = [];

let btns = ["pink","purple","white","yellow"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(started == false) {
       console.log("key pressed!");
       started = true;  //ekda start kelay so = ekdach start hou shkat

       levelUp();
    }
   
});

function btnFlash(btn) {
   btn.classList.add("flash");
   setTimeout(function () {
    btn.classList.remove("flash");
   }, 250);
}

function levelUp() {
    level++;
    h2.innerText = `Level ${level}`;

    //random btnflash
    let randIdx = Math.floor(Math.random() * 3);
    let randColr = btns[randIdx];
    let randBtn = document.querySelector(`.${randColr}`);
    console.log(randIdx);
    console.log(randColr);
    console.log(randBtn);

    //game seq print
    gameSeq.push(randColr);
    console.log(gameSeq);

    btnFlash(randBtn);
}

function btnFlashuser(btn) {
   btn.classList.add("userflash");
   setTimeout(function () {
    btn.classList.remove("userflash");
   }, 250);
}
function btnPress() {
   let btn = this;
   btnFlashuser(btn);

   //user seq store
   userColr = btn.getAttribute("id");
   
   userSeq.push(userColr);

   checkAns();
}


//for check user seq = game seq
function checkAns(){
    console.log("current level : ", level);

    let idx = level-1;

    if(userSeq[idx] === gameSeq[idx]){
          console.log("same value");
    } else {
        h2.innerText = `Game over! Press any key to start`;
    }

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
}
