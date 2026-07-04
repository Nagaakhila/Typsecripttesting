let empname: String ="John";
console.log(empname);
console.log(typeof empname);
let age:number=25
console.log(age);
console.log(typeof age);
let arr:(number|string)[]=[1,2,3,"four, five"]
console.log(arr);
console.log(typeof arr);
//function as type Annotations
function greet(empid1:string): string {
return `Hello, ${empid1} Welcome to Typescript`;
}
console.log(greet("John"))

let person:{name:string; age:number}= {
    name: "Alice",
    age:25
}
console.log(person)
console.log(typeof person)


let numbers:number[]=[1,2,3,4,5]
console.log(numbers)
