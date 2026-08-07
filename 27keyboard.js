// let inp = document.querySelector("input");

// inp.addEventListener("keydown", function() {
//   console.log("key was pressed.");
// });

// inp.addEventListener("keyup", function(event) {
//     console.log(event);
//   console.log("key was released.");
// });

// inp.addEventListener("keyup", function(event) {
//     console.log( "key = ",event.key);
//     console.log("code = ",event.code);
//   console.log("key was released.");
// });


//-------------Game

// let inp = document.querySelector("input");

// inp.addEventListener("keyup", function(event) {
//     console.log("code = ",event.code);

//     if(event.code == "ArrowUp"){
//         console.log("Character moves up");
//     }else if(event.code == "ArrowDown"){
//         console.log("Character moves down");
//     }else if(event.code == "ArrowLeft"){
//         console.log("Character moves left");
//     }else if(event.code == "ArrowRight"){
//         console.log("Character moves right");
//     }

// });

// just like this we can also use 

let inp = document.querySelector("input");

inp.addEventListener("keyup", function(event) {
    console.log("code = ",event.code);

    if(event.code == "KeyU"){
        console.log("Character moves up");
    }else if(event.code == "KeyD"){
        console.log("Character moves down");
    }else if(event.code == "KeyL"){
        console.log("Character moves left");
    }else if(event.code == "keyR"){
        console.log("Character moves right");
    }
    
});