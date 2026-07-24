document.getElementById("btn").onclick=()=>{
     alert("shruti Maruti")
 }

function message(){
    alert("you click me")
}

let p = document.createElement("p")
p.textContent = "<h1>world</h1>"
document.body.append(p);

//  console.log(document.getElementById("box").tagName);

 let div = document.createElement("div")
 div.id = "demo";
 console.log(div.id);

//  document.getElementById("box").classList.add("active");
 

const ul =  document.createElement("ul");
const li = document.createElement("li");
li.innerText = "JavaScript"
ul.appendChild(li);
console.log(ul.children.length);


document.getElementById("box").innerHTML+="<p>hii</p>"