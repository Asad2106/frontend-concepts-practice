//Array Example

//Declaring array
const fruits = ["Mango","Banana","Apple","Orange","Coconate"];

//find lemgth of the array
let lenOfArr = fruits.length; //in-built function in JavaScript

let text="<ul>";
for(let i=0; i<lenOfArr; i++){
    text = text+"<li>"+fruits[i]+"</li>";
}
text= text+"</ul>";

document.getElementById("demo").innerHTML = text;