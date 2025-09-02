// Activity 4: Function Parameters and Default Values

// Task 7: Write a function that takes two parameters and returns their product. Provide a default value for the second parameter.

function multiply (a, b = 1)
{
    return a * b;
}

    console.log(multiply(5,5));
    console.log(multiply(5));


// Task 8: Write a function that takes a person's name and age and returns a greeting message. Provide a default value for the age.

function greet (name, age = "unknown")
{
    console.log(`Hello ${name}. You are ${age} Year Old.`);
    
}

greet ("Hilal",22)
greet ("Wahab")
