
const weeks= ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday];

let lenOfArr = weeks.length;
let text = "<ul>"
for(i=0 ; i<lenOfArr; i++){
    text= text + "<li>" +weeks[i]+"</li>";
}
text="<ul>"

document.getElementById("demo").innerHTML = text;
