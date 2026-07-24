// document.title = "Hello"

let title = document.title = "Document  javascript";
console.log(title)

let head = document.getElementById("head");
head.textContent = "Document  javascript ";
head.style.color = "white";
head.style.backgroundColor = "brown";
// let btn = document.getElementByIdTagName("button")
function changeColor(){
    let body = document.body;
    body.style.background = "green"
    body.style.backgroundColor = "pink"
    const btn = document.querySelector("button");
    btn.style.padding = "10px"
    btn.style.color = "white"
    btn.style.backgroundColor = "blue"
    body.style.color = "white"
    btn.style.borderRadius = "20px"
    let text = document.querySelector("p");
    text.style.color = "black"


    
}