const addBtn = document.getElementById("add-btn");
const displayTask = document.getElementById("task-display");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener('click',()=>{
    
    let inputName=prompt("Please Enter The Task Name:");
    if(inputName != null){
       const table = document.createElement("table");
       table.setAttribute("class", "task-table");

       
       const headerRow = document.createElement("tr");
       headerRow.style.width = "100%";
       const td1 = document.createElement("td");
       td1.setAttribute("class", "task-name");
       let now = new Date();
       let date = now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear() + ' | ' + now.getHours() + ':' + now.getMinutes();
         td1.textContent = inputName;
         const br = document.createElement('br');
         td1.appendChild(br);
         td1.append(`Added on: ${date}`);

        const td2 = document.createElement("td");
        td2.setAttribute("class", "task-btns");

        const editBtn = document.createElement("button");
        editBtn.setAttribute("class", "edit-btn btn-icon fa-solid fa-pen");

        editBtn.addEventListener("click", ()=>{
            let editTitle = prompt("Enter your new Task name:");
            if(editTitle != null){
                td1.textContent = editTitle;
            }if(editTitle === ""){
                alert("Task name cannot be empty!");
                td1.textContent = inputName;
            }
        });

        const submitBtn = document.createElement("button");
        submitBtn.setAttribute("class", "submit-btn btn-icon fa-solid fa-check");
        let isSubmitted = true;
        submitBtn.addEventListener("click",()=>{
            if(isSubmitted){
                table.style.backgroundColor = "lightgreen";
                isSubmitted = false;
                submitBtn.setAttribute("class", "unsubmit-btn btn-icon fa-solid fa-rotate-left");
            }else{
                table.style.backgroundColor = "white";
                isSubmitted = true;
                submitBtn.setAttribute("class", "submit-btn btn-icon fa-solid fa-check");
            }});

        const delBtn = document.createElement("button");
        delBtn.setAttribute("class", "del-btn btn-icon fa-solid fa-trash");
       

        delBtn.addEventListener("click", ()=>{
            let confirmDel = confirm(`Are you sure you want to delete ${td1.textContent}`)
            if(confirmDel){
                displayTask.removeChild(table);
            }
        })

        headerRow.appendChild(td1);

        td2.appendChild(editBtn);
        td2.appendChild(submitBtn);
        td2.appendChild(delBtn);
        headerRow.appendChild(td2);
        table.appendChild(headerRow);
        displayTask.appendChild(table);


    }
    

})