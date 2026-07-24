//------Local stroge----

localStorage.setItem("username","Shruti Maruti");   //local is the parmanent storage in browser
localStorage.setItem("address","Bihar")             // session is not parmanent


let user = localStorage.getItem("username")
console.log("My user",user);
let add = localStorage.getItem("address")
console.log("My address",add);

localStorage.setItem("Mobile","880XXXXX568") 
let Mobile = localStorage.getItem("Mobile")
console.log(Mobile);

// localStorage.removeItem("Mobile","880XXXXX568") 
// let Mobile = localStorage.getItem("Mobile")
// console.log(Mobile);


let h1 = document.createElement("h1")
h1.textContent = user;
document.body.appendChild(h1);

let h2 = document.createElement("h2")
h2.textContent = add;
document.body.appendChild(h2);


//------session storage------


// sessionStorage.setItem("username","Shruti Maruti");   //local is the parmanent storage in browser
// sessionStorage.setItem("address","Bihar")             // session is not parmanent

// let user = sessionStorage.getItem("username")
// console.log("My user",user);
// let add = sessionStorage.getItem("address")
// console.log("My address",add);

// let h1 = document.createElement("h1")
// h1.textContent = user;
// document.body.appendChild(h1);

// let h2 = document.createElement("h2")
// h2.textContent = add;
// document.body.appendChild(h2);