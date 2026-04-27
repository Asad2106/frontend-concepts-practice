// -- Control Statments in JavaScript

//Converssation

//let name="14"; //String value
//document.write(name);

//var name = "14";
//var num = 15 ;
//var num2 = 5.5;

//var result = name+num+num2;
//document.write(typeof Number(name));
//document.write(String(num));//string is changed to num
//document.write(typeof num);
//document.write(typeof name);
//let str1 = "malesh";
//document.write(typeof str1);
//document.write("Current Value of str1 : "+str1);
//document.write("Data type of str1 :" +typeof str1);
//document.write("Convert String to Number str1: "+(typeof Number(str1)));

// in javascript when we add numeric and string value it always denoted as string value

// - Selective Statments

   // 1. if - when we have only true choice

   // 2.if-else

   // 3.if-else-if - when we need to compare more than two values

//let age=21;
//if(age>=18){
    //true part
  //  document.write("you are eligible to vote");
//}else{
    //false part
  //  document.write("you are not eligible to vote");
//}


//var str = NaN;//NaN- stands for Not a Number(the value which belongs to -infinite to +infinite
//remember if there is NaN in question it always executes true part 
//if(str!=NaN)
//{
  //  document.write("Not a Number");
//}else{
 //   document.write("It's a Infinite number")
//}

//let a = 3;
//let b = 9;//Greatest
//let c = 1;//Lowest

//Nested if-else
//if(a>b){
//  if(a>c){
//    document.write(a+" is the greatest number");
//}else{
//        document.write(c+" is the greatest number");    
//}
//}else{
//    document.write(b+" is the greatest number");
//} 


// - Looping Statements

  // 4. while - The while loop is used when you want the loop to execute and continue executing while the specefied condition is true
/*

let num = 3;
while(num<=10)
{
    document.write(num);
    num= num + 1;//num=3, num= 2+1 =3)
}//while loop terminate

/*          ----------Dry Run--------------


num    code{num<=10}       num = num+1       console(print)
---------------------------------------------------------------
1        1<=10[T]           num = 2             1
2        2<=10[T]           num = 2+1=3         2
3        3<=10[T]           num = 3+1+4         3
4        4<=10[T]
5        5<=10[T]
6        
7
8
9        9<=10[T]            num =9+1=10        9
10       10<=10[T]           num = 10+1 = 11    10
11       11<=10[T] loop terminate

/*

5 x 1 =5
5 x 2 =10
5 x 3 =15
5 x 4 =20
5 x 5 =25
5 x 6 =30
5 x 7 =35
5 x 8 =40
5 x 9 =45
5 x 10 =50
 
now make this as a code
*/

/*
let table = 5;//declared
let index =1;
while(index<=10)
{
  document.write(table +"*" +index+" = "+table*index);
  document.write("<br/>");
  index = index+1;

}//while loop terminate

//if you want to print output in the center give center tag 

//series 1 to 20
    //only print the number wchich is division by 2 through while loop
    // 2,4,6,8,10,12,14,16,18,20
/*
let startNum = 1;
let endNum = 20;
while(startNum <=endNum){
  if(startNum %2==0){
    let evenNum = startNum;
    document.write(evenNum+",");
  }
  startNum = startNum+1;
}
  */
  // 5. do-while

  // 6. for - simulgtaneously iteration

  let j = 20

  for(let i=1;i<=j;i++){
    if(i%2==0){
      let evenNo= i;
      document.write(evenNo)
    }
  }

  // 7. nested - for

// switch statements