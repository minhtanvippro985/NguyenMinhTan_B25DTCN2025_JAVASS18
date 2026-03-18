
let nameField = document.getElementById("contact-name");
let telField = document.getElementById("contact-phone");
let emailField = document.getElementById("contact-email");
let tableBody = document.getElementById("contact-tbody");
let tableFULL = document.getElementsByClassName("contact-table");



let employees = [
    {
        id: 1 ,
        name: "Nguyen Van An",
        tel : "0901234567",
        email : "nguyenvanan@gmail.com",
    },
      {
        id: 2 ,
        name: "Nguyen Van B",
        tel : "0901234537",
        email : "nguyenvanB@gmail.com",
    },


];


function getData(){
    let getEmployee = localStorage.getItem(`employeeList`);
    if (getEmployee){
        employees = JSON.parse(getEmployee);
        renderEmployees();
    }
};



function renderEmployees(){
    tableBody.innerHTML = ``;
    employees.forEach(employee => {
       
        tableBody.innerHTML+= `
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.tel}</td>
                <td>${employee.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete" onClick = "deleteEmployee(${employee.id},${employee.name})">Xóa</button>
                  </div>
                </td>`
    });
}

function resetTheForm(){
    let nameInput1 = nameField.value;
    let teleInput1 = telField.value;
    let emailInput1 = emailField.value;


    nameInput1 ="";
    teleInput1 ="";
    emailInput1="";
}

document.addEventListener("DOMContentLoaded" , renderEmployees)

// 
function createEmployee(event){
    event.preventDefault();
    let nameInput = nameField.value;
    let teleInput = telField.value;
    let emailInput = emailField.value;

    let newEmployee = 
    {
        id: employees.length !== 0 ? employees[employees.length - 1].id + 1 : 1,
        name: nameInput,
        tel: teleInput,
        email : emailInput,
    }
    employees.push(newEmployee);
    nameField.value ="";
    telField.value ="";
    emailField.value="";
    renderEmployees();
}


document.addEventListener("submit",createEmployee)


function deleteEmployee(id, name){
    if(confirm(`Ban co chac muon xoa ${name}`)){
        employees = employees.filter(employee => employee.id !== id);
        renderEmployees();
    }    
};


// function updateStats(id,name){
//     let 
// }