// function with no name

(fuction(){

    var forms= document.querySelectorAll('needs-validation'); //Call the class from html page
    Array.prototype.slice.call(forms).forEach(element => {
        forms.addEventlistner('submit', function(form){
            if (!form.checkValidity()){
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        },false);   
    });
    });
 