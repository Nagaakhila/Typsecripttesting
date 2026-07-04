enum Direction {
    North,
    south,
    east,
    west,
}
console.log(Direction.North)
console.log(Direction.south)
console.log(Direction.east)
console.log(Direction.west)

//Numeric Enum with custom values

enum statuscode{
    SUCCESS=200,
    NOTFOUND=404,
    SERVERERROR=500
}
    console.log(statuscode.SUCCESS)

    //iterate enums

    enum studentInfo
    {
        Name="John",
        Branch="cse",
        StudentID=678
    }

    for(let key in studentInfo){
        console.log(studentInfo[key]);
    }

    //Enums in objects

    enum statuscode1{
         SUCCESS1=200,
    NOTFOUND1=404,
    SERVERERROR1=500
    }
    let codes=Object.values(statuscode1);
    for(let v of Object.values(codes)){
        console.log(v)
    }

    //hetero enums

    enum Status{
        Active=1,
        Inactive="Inactive",
        Pending=2,
        Cancelled="CANCELLED"
    }
    let currentstatus:Status=Status.Active;
    console.log(currentstatus)




    










