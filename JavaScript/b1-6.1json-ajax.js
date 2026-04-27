// Main Fuction


function fetchUsers(){

    fetch("https://jsonplaceholder.typicode.com/users") // fake API, it is used for testing purpose...client gives you like this fake ids if you do google you will find this same link 

    .then(response => response.json()) // convert response to JSON 
    .then(data =>{
        let userList = document.getElementById("userList");
        userList.innerHTML="" ; // It Clears Previousu data .
        
        data.forEach(user => {
            let listItem = document.creataeElement("li");
            listItem.innerHTML = <strong> $ {user.name}</strong> - ${user.email};
            userList.appendChild(listItem);
        });
    })
    .catch(error => document.write("Error Fetching Data :" , error));

}
