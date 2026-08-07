//for 1 button
// let btn = document.querySelector('button');
// console.dir(btn);

// for all button

// let btns = document.querySelectorAll('button');

// for(btn of btns) {
//    btn.onclick = sayhello;
//    btn.onmouseenter = function () {
//     console.log("you entered button");
//    }
// }

// function sayhello() {
//     console.log("Hello");
// }


//method 1

// btn.onclick = function() {
//     console.log("button was clicked");
// };


//method 2

// function sayhello() {
//     console.log("Hello");
// }

// btn.onclick = sayhello;



// -------- Event Listener--------


let btns = document.querySelectorAll('button');

 for(btn of btns) {

    // btn.addEventListener("click",sayHello);
    // btn.addEventListener("click",sayName);

     btn.addEventListener("dblclick",function(){  //double clicked
        console.log("You double clicked!");
     });
 }

 function sayHello() {
    alert("Heyyy!");
 }

  function sayName() {
    alert("Heyyy Dee!");
 }

//   Event listener part 10 . 5

let p = document.querySelector("p");

p.addEventListener("click", function() {
   console.log("P is clicked.")
});

let box = document.querySelector(".box");

box.addEventListener("mouseenter", function() {
   console.log("Mouse is enter")
});


// for multiple 

let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let h5 = document.querySelector("h5");


function changeColor(){
   console.dir(this.innerText);
   this.style.backgroundColor = "orange";
}
h1.addEventListener("click", changeColor); 
h3.addEventListener("click", changeColor); 
h5.addEventListener("click", changeColor); 
   
