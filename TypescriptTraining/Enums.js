"use strict";
var Direction;
(function (Direction) {
    Direction[Direction["North"] = 0] = "North";
    Direction[Direction["south"] = 1] = "south";
    Direction[Direction["east"] = 2] = "east";
    Direction[Direction["west"] = 3] = "west";
})(Direction || (Direction = {}));
console.log(Direction.North);
console.log(Direction.south);
console.log(Direction.east);
console.log(Direction.west);
//Numeric Enum with custom values
var statuscode;
(function (statuscode) {
    statuscode[statuscode["SUCCESS"] = 200] = "SUCCESS";
    statuscode[statuscode["NOTFOUND"] = 404] = "NOTFOUND";
    statuscode[statuscode["SERVERERROR"] = 500] = "SERVERERROR";
})(statuscode || (statuscode = {}));
console.log(statuscode.SUCCESS);
//iterate enums
var studentInfo;
(function (studentInfo) {
    studentInfo["Name"] = "John";
    studentInfo["Branch"] = "cse";
    studentInfo[studentInfo["StudentID"] = 678] = "StudentID";
})(studentInfo || (studentInfo = {}));
for (let key in studentInfo) {
    console.log(studentInfo[key]);
}
//Enums in objects
var statuscode1;
(function (statuscode1) {
    statuscode1[statuscode1["SUCCESS1"] = 200] = "SUCCESS1";
    statuscode1[statuscode1["NOTFOUND1"] = 404] = "NOTFOUND1";
    statuscode1[statuscode1["SERVERERROR1"] = 500] = "SERVERERROR1";
})(statuscode1 || (statuscode1 = {}));
let codes = Object.values(statuscode1);
for (let v of Object.values(codes)) {
    console.log(v);
}
//hetero enums
var Status;
(function (Status) {
    Status[Status["Active"] = 1] = "Active";
    Status["Inactive"] = "Inactive";
    Status[Status["Pending"] = 2] = "Pending";
    Status["Cancelled"] = "CANCELLED";
})(Status || (Status = {}));
let currentstatus = Status.Active;
console.log(currentstatus);
