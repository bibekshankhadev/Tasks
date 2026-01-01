// 1. Write a function that uses a `for` loop to print numbers from 1 to 10.
function printOneToTen(){
    for(let i = 0; i<=10; i++){
        console.log(i);
        
    }
}
// printOneToTen()

// 2. Write a function that uses a `for` loop to calculate and return the sum of the first `n` natural numbers.
function sumOfNaturalNumber(num){
    let sum = 0;
    for(let i =0; i<=num; i++){
        sum += i;
        
    }
   console.log(sum);
   
    
}
// sumOfNaturalNumber(7)
// 3. Write a function that uses a `for` loop to print all even numbers between 1 and 20.
function evenNumbers(){
    for(let i=0; i<=20; i++){
        if(i%2==0){
            console.log(i);
            
        }
    }
}
// evenNumbers()
// 4. Write a function that uses a `for` loop to print all odd numbers between 1 and 20.
function oddNumbers(){
    for(let i=0; i<=20; i++){
        if(i%2!==0){
            console.log(i);
            
        }
    }
}
// oddNumbers()
// 5. Write a function that uses a `for` loop to calculate and return the factorial of a given number `n`.
function factorial(num){
    let multiple = 1;
    for(let i = 1; i<=num; i++){
        multiple *= i;
    }
    console.log(multiple);
    
};

// factorial(7);
// 6. Write a function that uses a `for` loop to print the multiplication table of 5.
function multiplicationTable(){
    for (let i=1; i <= 10; i++){
    console.log(`5 X ${i} = ${5 * i}`);
    
}
}
// multiplicationTable()
// 7. Write a function that uses a `for` loop to print numbers from 10 to 1 in reverse order.
    function reverseOrder(){
        for(let i=10; i>=1; i--){
            console.log(i);
            
        }
    }
    // reverseOrder()
// 8. Write a function that uses a `for` loop to print all multiples of 3 between 1 and 30.
function multiples(){
    for(let i=1; i <=30; i++){
        if(i%3 == 0){
            console.log(i);
            
        }
    }
}
// multiples()
// 9. Write a function that uses a `for` loop to calculate and return the sum of all even numbers between 1
// and 50.
function sumOfEvenNumbers(){
    let sum = 0;
    for(let i = 0; i<= 50; i++){
        if(i%2 == 0){
            sum += i
        }
    }
    console.log(sum);
    
}
// sumOfEvenNumbers()
// 10. Write a function that uses a `for` loop to calculate and return the sum of all odd numbers between 1
// and 50.
function sumOfOddNumbers(){
    let sum = 0;
    for(let i = 0; i<= 50; i++){
        if(i%2 !== 0){
            sum += i
        }
    }
    console.log(sum);
    
}
// sumOfOddNumbers()
// 11. Write a function that uses a `for` loop to print all numbers between 1 and 100 that are divisible by 5.
function numberDivisibleByFive(){
    for(let i = 1; i<=100; i++){
        if(i%5==0){
            console.log(i);
            
        }
    }
}
// numberDivisibleByFive()
// 12. Write a function that uses a `for` loop to print the first 10 numbers in the Fibonacci sequence.
function fibonacci(){
    let num1 = 0;
    let num2 = 1;
    for(let i = 0; i<=10; i++){
        console.log(num1);
        num2 += num1;
        num1= num2 - num1;
        
    }
}
// fibonacci()
// 13. Write a function that uses a `for` loop to count and return the number of digits in a given positive
// integer.
// function digitCount(num){
//     for(let i=0; i<=num; i++){

//     }
// }

// 14. Write a function that uses a `for` loop to print the square of each number from 1 to 10.
function square(){
    for(let i=0; i <=10; i++){
        console.log(i**2);
    }
}
// square()
// 15. Write a function that uses a `for` loop to calculate and return the sum of the squares of the first `n`
// natural numbers.
function sumOfSquares(num){
    let sum = 0;
    for(let i =0; i<=num; i++){
        let square = i**2;
        sum += square;
    }
    console.log(sum);
    
}
// sumOfSquares(5)
// 16. Write a function that uses a `for` loop to print the cube of each number from 1 to 10.
function cube(){
    for(let i=0; i <=10; i++){
        console.log(i**3);
    }
}
// cube()
// 17. Write a function that uses a `for` loop to find and return the smallest number greater than 0 that is
// divisible by both 3 and 4.
function smallestNumber(num){
    for(let i = 1; i<=num; i++){
        if(i%3==0 && i%4==0 && i>0){
            return i           
        }
    }
}
// smallestNumber(120)
// 18. Write a function that uses a `for` loop to print the first 10 even numbers.
    function firstTenEvenNumbers(){
        for(let i = 0; i<=10; i++){
            console.log(i*2);
            
        }
    }
    // firstTenEvenNumbers()
// 19. Write a function that uses a `for` loop to print all numbers from 1 to 100 that are divisible by both 2
// and 5.
function numbersDivisible(){
    for(let i = 0; i<=100; i++){
        if(i%2===0 && i%5===0){
            console.log(i);
            
        }
    }
}
// numbersDivisible()
// 20. Write a function that uses a `for` loop to calculate and return the sum of all multiples of 3 or 5 below
// 100.
