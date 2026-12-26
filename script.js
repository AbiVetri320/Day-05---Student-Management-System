
// Get HTML Elements

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("search");


// Student Array

let students = [];


// Add Student

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const registerNo = document.getElementById("registerNo").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;

    // Check duplicate register number

    const duplicate = students.some(function(student) {
        return student.registerNo.toLowerCase() === registerNo.toLowerCase();
    });

    if (duplicate) {
        alert("Register Number already exists!");
        return;
    }

    // Create Student Object

    const student = {
        name: name,
        registerNo: registerNo,
        email: email,
        department: department
    };

    // Add student to array

    students.push(student);

    displayStudents();

    studentForm.reset();

});


// Display Students

function displayStudents(list = students) {

    studentList.innerHTML = "";

    list.forEach(function(student) {

        const row = document.createElement("tr");

        const values = [
            student.registerNo,
            student.name,
            student.email,
            student.department
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.registerNo = student.registerNo;

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

    totalStudents.textContent = students.length;

}


// Delete Student - Corrected Version

studentList.addEventListener("click", function(event) {

    const button = event.target.closest(".delete-btn");

    if (!button) {
        return;
    }

    const registerNo = button.dataset.registerNo;

    students = students.filter(function(student) {
        return student.registerNo !== registerNo;
    });

    displayStudents();

});


// Search Student

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.registerNo.toLowerCase().includes(searchValue)
        );

    });

    displayStudents(filteredStudents);

});
