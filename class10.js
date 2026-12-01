// Functions => set of code 
// 4 Types
// no argument, no return
// no argument, but with return
// with argument, but no return
// with argument, with return

// 1) no argument, no return
function greetings(){
    console.log("Welcome User");
}

// greetings()
// greetings()

// 2) no argument, but with return
function calculate(){
    let a = 10;
    let b = 20;
    return a + b;
}

// console.log(calculate())
// let result = calculate()
// console.log(result)

// 3) with argument, but no return
// paramater, argument
function sayHello(name){ // placeholder => praramter
     console.log(`Welcome ${name}`);
}
// sayHello("Farzeen"); // actual value => argument

// 4) with argument, with return

function multiply(num1, num2){
    return num1 * num2;
}

// console.log(multiply())
// let result = multiply(2,3);
// let a = 4;
// let b = 7;
// let result = multiply(a,b)

// let a = Number(prompt("Enter Your First Number:"))
// let b = Number(prompt("Enter Your Second Number:"))

// let result = multiply(a,b)

// console.log("Result is: " + result);
// console.log(`Result is:  ${result}`);
// alert("Result is: " + result)


// Task
function calculator(num1, num2, operator){
    if(operator == "+"){
        return num1 + num2;
    }
    else if(operator == "-"){
        return num1 - num2;
    }
    else if(operator == "*"){
        return num1 * num2;
    }
    else if(operator == "/"){
        if(num2 == 0){
            return "Error: Denominator Can't be Zero";
        } else{
            return num1 / num2;
        }
    } else{
        return "Invalid Operator!"
    }
}

let value1 = Number(prompt("Enter Your First Number: "))
let value2 = Number(prompt("Enter Your Second Number: "))
let operator = prompt("Enter Your Operator (+,-,*,/) ")

let result = calculator(value1, value2, operator);
alert("Result: " + result);
console.log("Result: " + result);