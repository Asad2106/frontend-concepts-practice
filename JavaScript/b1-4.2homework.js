
//  question in detail : write one custom function name addTwoNum(num1,num2);(2,"s")
//  - test exception through try-catch block
//  - browser message or exception message :- YOu have not inputed numeric number your input number is string.

// Creating cutstom function for getting rectangle area and generatoin exception if wrong input found then exception will generate in browser

function getRecArea(idth,height){

    //  Here validating width and height wheather it is a number or not
    if(isNaN(width) || isNaN(height)){
        alert("Parameters are not a number");
    }
}
try {
    getRecArea(10,'A');// Passing wrong values as a input on function
} catch (err) {
    //  Exception Generated ehrn they found one is numeric value and another is a char value
    document.write("Exceptoin :",+err);
} finally{
    document.write("I have no Idea what is happening above");
}


//Area of Rectanlge = length * width