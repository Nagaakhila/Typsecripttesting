"use strict";
//single dimensional array
let numbers = [1, 2, 3, 4];
console.log(numbers);
//print data using index
console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);
console.log(numbers[3]);
//for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
//multi dimensional array
let mArray = [[10, 20], [30, 40]];
console.log(mArray);
//print using index
console.log(mArray[0][0]);
console.log(mArray[0][1]);
//for loop
for (let i = 0; i < mArray.length; i++) {
    for (let j = 0; j < mArray[i].length; j++) {
        console.log(mArray[i][j]);
    }
}
//Array object
let arr = new Array("Hello,Hi");
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
