// JavaScript Function to validate form field
//JavaScript checks all things filled or not if not indicates to fill

//down replace variable with id ... in comment secton 
//main function - onsubmit me jo hai voh this
function formCheck(){
    let userId = document.getElementById("userid").value;//this is taken from field for userid(min 5 character,max 15 char) .. jo name me likhe voich likhna idar ,uid indicates userid
    let Password = document.getElementById("passid").value;//variable for password(min 5 cahr , max 12 char)
    let name = document.getElementById("username").value;//variable for username
    let genderM = document.getElementById("gen-m").value;//variable for gender-male
    let genderF = document.getElementById("gen-f").value;//variable for gender-female
    let genderT = document.getElementById("gen-t").value;//variable for gender-trans
    let email = document.getElementById("email").value;//variable for email
    let country = document.getElementsByName("country").value;//variable for country...language is not req
    let address = document.getElementById("textarea").value;
    let zip = document.getElementById("zip").value;//variable for pincode

    let emailPattern = /^[^\s@]+^\s@]+\.[^s@]+$/;//this three are patterns.....abc@12 or more types
    let zipPattern = /^\d{6}$/;

    //Function to validate user Id
    if (userId.length < 5){
      alert("User ID must be at least 5 characters long");
      return false;
    }

    //Function to validate Password
    if (passworf.length < 6){
      alert("Password must be at least 6 cahracters long");
      return false;
    }

    //Function to validate user name
    if (name.trim() == ""){
      alert("Name cannot be empty");
      return false;
    }

    //Function to validate GENDER
    if (!genderM && !genderF && !genderT) {
      alert("Please select a gender");
      return false;
    }

    //Function to validate email id
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return false;
    }

    //Function to validate Country
    if (country === "Select") {
      alert("Please select a country");
      return false;
    }

    //Function to validate address(textarea)
    if (address.trim() == ""){
      alert("Address cannot be empty");
      return false;
    }

    //Function to validate Zip Code()
    if (!zipPattern.test(zip)) {
      alert("ZIP code must be a 5-digit number");
      return false;
    }

    alert("Form submitted successfully!");
    return true;
}

document.querySelector("form").addEventListener("submit",function(event) {
    if (!formCheck()) {
        event.preventDefault();
    }
});