let btn = document.querySelector("button");

btn.addEventListener("click", function() {
    let h3 = document.querySelector("h3");
    let randomColour = getRandomcolour();
    h3.innerText = randomColour;

    console.log("colour updated!");

    let div = document.querySelector("div");
    div.style.backgroundColor = randomColour;

});



function getRandomcolour() {
   let red = Math.floor(Math.random() * 255);
   let green = Math.floor(Math.random() * 255);
   let blue = Math.floor(Math.random() * 255);

   let color = `rgb(${red},${green},${blue})`;
   return color;

}