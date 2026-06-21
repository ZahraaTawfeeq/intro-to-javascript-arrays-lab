//EXERCISE 1
const foods = [];
console.log('Exercise 1 result:', foods);

//EXERCISE 2
foods.push('pizza', 'cheeseburger')
console.log('Exercise 2 result:', foods);

//EXERCISE 3
foods.unshift('taco')
console.log('Exercise 3 result:', foods);

//EXERCISE 4
favFood = foods[1]
console.log('Exercise 4 result:', favFood);

//EXERCISE 5
foods.splice(2, 0, 'tofu')
console.log('Exercise 5 result:', foods);

//EXERCISE 6
foods.splice(1, 1, 'sushi', 'cupcake')
console.log('Exercise 6 result:', foods);

//EXERCISE 7
const yummy = foods.slice(1, 3)
console.log('Exercise 7 result:', yummy);

//EXERCISE 8
const soyIdx = foods.indexOf('tofu')
console.log('Exercise 8 result:', soyIdx);

//EXERCISE 9
const allFoods = foods.join(' -> ')
console.log('Exercise 9 result:', allFoods);

//EXERCISE 10
const hasSoup = foods.includes('soup')
console.log('Exercise 10 result:', hasSoup);

//EXERCISE 11
const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
const odds = []
for (let oddNums of nums) {
    if (oddNums % 2 !== 0) {
        odds.push(oddNums)
    }
}
console.log('Exercise 11 result:', odds);


//EXERCISE 12
const fizz = []
const buzz = []
const fizzbuzz = []

// nums.forEach(function (numbers) {
//     if (numbers % 5 == 0) {
//         buzz.push(numbers)
//     }
//     else if (numbers % 3 == 0) {
//         fizz.push(numbers)
//     }
//     else if (numbers % 3 == 0 && numbers % 5 == 0) {
//         fizzbuzz.push(numbers)
//     }
// })

nums.forEach(function (numbers) {

    if (numbers % 3 == 0) {
        fizz.push(numbers)
    }
    if (numbers % 5 == 0) {
        buzz.push(numbers)
    }
    if (numbers % 3 == 0 && numbers % 5 == 0) {
        fizzbuzz.push(numbers)
    }
})

console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);
