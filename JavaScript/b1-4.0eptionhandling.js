 
 //Function exception ex with tey statement

 try{
    //function
    addUser(); // A function written here is not defined or available
 }catch(err){
    document.write("<b>"+"Message from javascript compiler : "+err.message+"</br>"+"</b>");
    document.write("</br>")
    document.write("<b>"+"Name of the Error : "+err.name+"</br>"+"</b>");
    document.write("</br>")
    document.write("<b>"+"Stack Information : "+err.stack+"</br>"+"</b>");
     

}