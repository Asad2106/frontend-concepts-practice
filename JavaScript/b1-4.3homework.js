/* 1.create one html file

- create two input box as below

- Enter first number

- Enter seconed number

- Input type : submit

- create onSubmit javaScript event

2. Create on JavaScript file

write function for finding area of triangle

- Validate whther the input is number or not

if inputted number is not a number then generate exception "Inputted value/arugment is not a number 

- if inputted both argument is correct then display area of tringle through alert message

*/


function findAreaTriangle(){
    let length = document.getElementById("num1").value;
    let width = document.getElementById("num2").value;
    console.log(length);
    console.log(width);

    function areaofTri(length,width){

        if (isNaN(length) || isNaN(width)){
                alert("Input value/argument is not a number");
        }else{
                let result = 0.5 * length * width;
                alert("The area of rectanglt is :"+result);
        }
    }
    try {
         areaofTri(length,width);
    } catch (err) {
        document.write("Wrong input number ",+err);
    }
}