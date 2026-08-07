let form = document.querySelector("form");

// form.addEventListener("submit", function(event){
//     event.preventDefault();
//     // alert("Form submitted!");

//     // let inp = document.querySelector("input");
//     let user = document.querySelector("#user");
//     let pass = document.querySelector("#pass");
//     // console.dir(inp);
//     console.log(user.value);  //innerText yaha work nahi krta
//     console.log(pass.value); 

//     alert(`Hii, ${user.value}, your password is set to ${pass.value} .` );
// });







//using indirect way



// form.addEventListener("submit", function(event){
//     event.preventDefault();
//     console.dir(form);

//      let user = this.elements[0];  //form.elements[0]
//      let pass = this.elements[1];

//     console.log(user.value); 
//     console.log(pass.value); 

//     alert(`Hii, ${user.value}, your password is set to ${pass.value} .` );
// });





//change event


//  form.addEventListener("submit", function(event){
//     event.preventDefault();
//  });

// let user = document.querySelector("#user");

// user.addEventListener("change", function(){
      
//     console.log("change event");
//     console.log("final input=", user.value);
// });

// user.addEventListener("input", function(){
      
//     console.log("input event");
//     console.log("final input=", user.value);
// });


//my text editor

let inp = document.querySelector("#text");
let p = document.querySelector("p");

inp.addEventListener("input", function() {
    console.log(inp.value);
    p.innerText = inp.value;
});


//Event Bubbling

let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", function() {
    console.log("div was clicked");
});

ul.addEventListener("click", function() {
    console.log("ul was clicked");
});

for(li of lis) {

    li.addEventListener("click", function() {
    console.log("li was clicked");
});

}
