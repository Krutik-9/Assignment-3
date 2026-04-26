// 1. Greeting 

let button = document.getElementById("greet");
let input = document.getElementById("nameinput");
let heading = document.querySelector(".heading h1");

button.addEventListener("click", function () {
    let name = input.value;

    if (name.trim() !== "") {
        heading.textContent = "Hello, " + name;
    } else {
        heading.textContent = "Hello";
    }
    return
});


// Background colour of boxes

let boxes = document.querySelectorAll(".box");

boxes.forEach(function (box) {
    box.addEventListener("click", function () {

        let color = box.getAttribute("data-color");

        box.style.backgroundColor = color;

    });
});