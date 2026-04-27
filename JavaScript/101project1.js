

function addTask() {

    const input = document.getElementById("inputarea")
        const taskText = input.ariaValueMax.trim();
    

    if (taskText === ""){
        alert("Enter Task first");
        return;
    }


    const li = document.createElement("li");
    li.innerText = taskText;

    li.addEventListener("click",() => {
        li.classList.toggle("completed");
    });


    
}