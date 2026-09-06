let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

// div.addEventListener("click", function() {
//     console.log("div was clicked");
// });

// ul.addEventListener("click", function() {
//     console.log("ul was clicked");
// });

// for(li of lis){

//     li.addEventListener("click", function() {
//     console.log("li was clicked");
// });

// }


// Event bubbling  -- here if i clicked on li then ul & div also clicked ,, for stop this we use
// --> event.stopPropagation()


div.addEventListener("click", function() {
    console.log("div was clicked");
});

ul.addEventListener("click", function(event) {
    event.stopPropagation();
    console.log("ul was clicked");
});

for(li of lis){

    li.addEventListener("click", function(event) {
    event.stopPropagation();
    console.log("li was clicked");
});

}