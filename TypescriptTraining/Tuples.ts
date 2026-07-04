let student:[number, string,boolean]=[1,"John",true];
console.log(student);

//accessing tuple elements
console.log(student[0]);
console.log(student[1]);
console.log(student[2]);

//operations in tuples

//push

student.push(2,"Doe",false)
console.log(student)

//pop
//console.log(student)
student.pop()
console.log(student.length);
console.log(student)

//modify

let emptuple:[string,number,string]=["Ganesh",25,"tcs"]
emptuple[1]=60;
console.log(emptuple)
emptuple[2]="UST";
console.log(emptuple)

//Clear

let cleartuples:[number,string,number]=[30,"Person",10]
cleartuples = [30,"",10] as [number,string,number];
console.log(cleartuples)

