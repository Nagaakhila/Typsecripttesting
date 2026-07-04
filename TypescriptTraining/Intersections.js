"use strict";
let emp = {
    id: 1,
    name: "John",
    department: "IT",
    nameManager: "Doe"
};
console.log(emp);
//function with intersection types
function displayEmployeeDetails(employee) {
    console.log(`Employee ID: ${employee.id}`);
    console.log(`Employee ID: ${employee.name}`);
    console.log(`Employee ID: ${employee.department}`);
    console.log(`Employee ID: ${employee.nameManager}`);
}
