let head = document.getElementById("heading")
head.textContent = "Document Object Model";


// const paragraphs = document.getElementsByClassName("text");
// console.log(paragraphs);
// console.log(paragraphs[0].textContent);
// console.log(paragraphs[1].textContent);
// console.log(paragraphs[2].textContent);


// for(let i = 0;i < paragraphs.length;i++ ){
//     paragraphs[i].textContent = "this is my paragraphs"+i;
// }

// const p = document.getElementsByClassName("p")
// const h1 = document.getElementsByClassName("h1")
// console.log(h1)
// console.log(p[0])
// console.log(p[1])
// console.log(p[2])

let para = document.querySelectorAll(".text");
console.log(para)

for(let i = 0; i < para.length;i++){
    para[i].style.color = "blue";
    para[i].style.fontSize = "50px";
    para[i].style.bagroundColor = "yellow"
}
let item = document.getElementById("item");
console.log(item)

let h1 = document.createElement("h1");
let p = document.createElement("p");
p.textContent =  "I am shruti tag "
h1.textContent = "I am Student"
console.log(h1)
item.append(h1,p)


