let fruits = ["Apple","Mango","Litchi","Water Melon","Dragon Fruits"];
// create vegetable  of array and push in new div item ?

let item = document.getElementById("item")

for(let i = 0; i < fruits.length; i++){
    let h3 = document.createElement("h3");
    h3.append(fruits[i])
    h3.style.border = "2px solid black"
    h3.style.display = "flex"
    // h3.style.display = "inline"
    h3.style.margin = "10px"
    h3.style.padding = "15px"
    h3.style.borderRadius = "50px"
    h3.style.width="150px"
    h3.style.justifyContent="center"
    h3.style.backgroundColor ="brown"
    item.append(h3)
}