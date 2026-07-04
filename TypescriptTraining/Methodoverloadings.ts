class calculator{
    add(a:number,b:number):number;
    add(a:string,b:string):string

    add(a:any,b:any):any{
        return a+b;
    }
}

let cal=new calculator();

console.log(cal.add(10,20));
console.log(cal.add("hello","TS"));