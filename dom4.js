function removeElement(){
    const ul=document.querySelector("ul");
    ul.lastElementChild.remove();
    console.log("button click")
}
function removeElementfirst(){
    const ul=document.querySelector("ul");
    ul.firstElementChild.remove();
    console.log("button click")
}

function changeBackground(){
  let body = document.body;
  body.style.backgroundColor ="aqua"
  body.style.color = "blue"
   
}