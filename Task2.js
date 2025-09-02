// Activity 2: Function Expression

// Task 3: Write a function expression to find the maximum of two numbers and log the result to the console.

const findMax = function (a,b)
{
    const Max = a > b ? a : b;
    console.log(`The Max of ${a} and ${b} is ${Max}`);
    
}

findMax (6, 9) ;


// Task 4: Write a function expression to concatenate two strings and return the result.

let  concatenate = function (str1, str2)
{
    return str1 + str2 ;    
}

console.log(concatenate("Hello ","World!"));

