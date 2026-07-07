const operations = require("./operations");

const args = process.argv; 

const operation = args[2];
const num1 = Number(args[3]);
const num2 = Number(args[4]);

if(isNaN(num1) || isNaN(num2)) {
    console.log("Please Enter A Valid Number.");
    process.exit();
}

switch (operation) {
    case "add":
        console.log("Result =", operations.add(num1, num2));
        break;

    case "sub":
        console.log("Result =", operations.sub(num1, num2));
        break;

    case "mul":
        console.log("Result =", operations.mul(num1, num2));
        break;

    case "div":
        console.log("Result =", operations.div(num1, num2));
        break;

    default :
        onsole.log("Invalid Operation");
        console.log("Use:");
        console.log("add");
        console.log("sub");
        console.log("mul");
        console.log("div");
}