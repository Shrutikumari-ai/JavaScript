// document.title = "Hello"

let title = document.title = "DOcument Object model in javascript";
console.log(title)

let head = document.getElementById("head");
head.textContent = "DOM stands for Document Object ";
head.style.color = "blue";
head.style.backgroundColor = "yellow";
// let btn = document.getElementByIdTagName("button")
function changeColor(){
    let body = document.body;
    body.style.background = "green"
    body.style.backgroundColor = "red"
    const btn = document.querySelector("button");
    btn.style.padding = "10px"
    btn.style.color = "white"
    btn.style.backgroundColor = "blue"
    body.style.color = "white"
     btn.style.borderRadius = "20px"


    
} 

function change(){
    let body = document.body;
    body.style.background = "red"
    body.style.color = "white"
    body.style.backgroundColor = "pink"
    const btn2 = document.getElementById("redbtn");
    btn2.style.padding = "10px"
    btn2.style.color = "white"
    btn2.style.backgroundColor = "blue"
    btn2.style.borderRadius = "20px"


    
} 