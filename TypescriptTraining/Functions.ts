//without paramters
function greet():void{
    console.log("Welcome to javascript")
}
//with paramters and without return type
function greetperson(name:string): void{
    console.log(`Hello ${name}`)

}
greetperson("Alice")
greetperson("Bob")

//with paramters and return type

function add(a:number, b:number):number{
    return a+b;
}
let sum=add(5,10);
console.log(`The sum of 5 and 10 is:${sum}`);

//anonymus functions -functions without name

let square=function(num:number):number{
    return num*num
}
console.log(`The sqaure of 4 is :${square(4)}`)

//arrow functions -conscise syntax for writing functions

let multiply=(x:number,y:number):number=>{
    return x*y;
}
console.log(`The sqaure of 5 and 3 is :${multiply(5,3)}`);

//function with out return type paramter

function add1(a:number,b:number){
 return a+b;
}




