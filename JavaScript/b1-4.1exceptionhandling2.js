
try{
     //alert is predefined funcion which print message on browser
    alert("I am happy to learn JavaScript");
}catch(e){
     
    document.write("addalert()->is not a predefined function :- Exception Occured "+"</br>");//Custom defined Exception name 
}finally{
    document.write("I am finally block and I am executed at least once "+"</br>"+"if exception is there or not");
}
