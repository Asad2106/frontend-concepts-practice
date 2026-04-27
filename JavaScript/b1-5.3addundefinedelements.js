const fruits = ["Mango","Banana","Apple","Orange",];

//adding pineapple forcefully 

fruits[7] = "Pineapple";

let lenOfArr = fruits.length;
let text="";

for(i=0;i<lenOfArr;i++){
    text=text + fruits[i] +"<br>";
}
document.getElementById("jsdemo").innerHTML = text;