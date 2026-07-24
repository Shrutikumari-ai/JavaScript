function changeText(){
let h1 = document.querySelector("h1")
h1.textContent = "welcome to javascript DOM";
}

function changepurple(){
    let box1 = document.querySelector(".box1")
document.body.style.background = "purple";
}

function changegreen(){
    let box2 = document.querySelector(".box2")
document.body.style.background = "green";
}

function changeyellow(){
    let box3 = document.querySelector(".box3")
document.body.style.background = "yellow";
}

function changeFontSize(){
let Font = document.querySelector(".Font");
Font.style.fontSize = "50px"

}

function hide(){
    let box1 = document.querySelector(".box1") 
    let box2 = document.querySelector(".box2") 
    let box3 = document.querySelector(".box3") 
    box1.style.display = "none"
    box2.style.display = "none"
    box3.style.display = "none"
}

function Show(){
    let box1 = document.querySelector(".box1") 
    let box2 = document.querySelector(".box2") 
    let box3 = document.querySelector(".box3") 
    box1.style.display = "inline"
    box2.style.display = "inline"
    box3.style.display = "inline"
}