let value:string|number;
value="Hello Typescript";
console.log(value);
value=42;
console.log(value);


//function paramter with unin type

function displayType(word:string|number){
    if(typeof word =="string"){
        console.log(`The value is a string: ${word}`);
    }else if(typeof word=="string"){
        console.log(`The value is a number: ${word}`);
}
}
displayType("TCS");
displayType(100);

//union type with arrays

let mixedArray:(String|number)[]= ["Hello",42, "Typescript",100]
console.log(mixedArray)

