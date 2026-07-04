type Employee={
    id:number;
    name:string;
    department :string;

}

type Manager={
    nameManager:string;
}

type EmployeeDetails=Employee&Manager;

let emp: EmployeeDetails= {
    id:1,
    name:"John",
    department:"IT",
    nameManager:"Doe"

}
console.log(emp)

//function with intersection types

function displayEmployeeDetails(employee:Employee & Manager){
console.log(`Employee ID: ${employee.id}`);
console.log(`Employee ID: ${employee.name}`);
console.log(`Employee ID: ${employee.department}`);
console.log(`Employee ID: ${employee.nameManager}`);
}