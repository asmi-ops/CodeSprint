
const javascriptQuestions = {

    /* =========================================
       EASY QUESTIONS
    ========================================= */

    Easy: [

        // Q1 - Array.from()
        {
            question: "What will be the output?",
            code: `const str = "Uvais";
const arr = Array.from(str);
console.log(arr);`,
            options: {
                a: '["Uvais"]',
                b: '["U", "v", "a", "i", "s"]',
                c: "Uvais",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Array.from() converts an iterable, such as a string, into an array of its individual elements."
        },

        // Q2 - String Equality
        {
            question: "What will be the output?",
            code: `let a = "hello" + "world";

if (a == "hello world") {
    console.log("hy");
} else {
    console.log("bye");
}`,
            options: {
                a: "hy",
                b: "bye",
                c: "none",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: '"hello" + "world" produces "helloworld" without a space. Therefore, the condition is false.'
        },

        // Q3 - Object Properties
        {
            question: "What will be the output?",
            code: `let user = {
    name: "Rahul",
    age: 16,
    marks: 80
};

user.marks += 10;
console.log(user.marks);`,
            options: {
                a: "80",
                b: "90",
                c: "100",
                d: "70"
            },
            correctAnswer: "b",
            explanation: "The marks property is increased by 10. Therefore, 80 + 10 = 90."
        },

        // Q4 - String Repetition
        {
            question: "What will be the output?",
            code: `let x = "7";
console.log(x * 2);`,
            options: {
                a: "14",
                b: "77",
                c: "72",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "The multiplication operator converts the numeric string '7' into the number 7. Therefore, 7 * 2 = 14."
        },

        // Q5 - Block Scope
        {
            question: "What will be the output?",
            code: `{
    let x = 10;
}
console.log(typeof x);`,
            options: {
                a: "10",
                b: "undefined",
                c: "ReferenceError",
                d: "null"
            },
            correctAnswer: "b",
            explanation: "The variable x is declared inside a block using let, so it cannot be accessed outside that block. typeof an undeclared variable returns 'undefined'."
        },

        // Q6 - Nullish Coalescing
        {
            question: "What will be the output?",
            code: `let value = 0;
console.log(value ?? 100);`,
            options: {
                a: "100",
                b: "0",
                c: "null",
                d: "undefined"
            },
            correctAnswer: "b",
            explanation: "The ?? operator uses the right-hand value only when the left-hand value is null or undefined. Since 0 is neither, the output is 0."
        },

        // Q7 - Array map()
        {
            question: "What will be the output?",
            code: `const nums = [1, 2, 3];
const result = nums.map(n => n * 2);
console.log(result);`,
            options: {
                a: "[1, 2, 3]",
                b: "[2, 4, 6]",
                c: "[1, 4, 9]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "map() creates a new array by applying the callback to every element. Each number is multiplied by 2."
        },

        // Q8 - Object.keys()
        {
            question: "What will be the output?",
            code: `const user = {
    name: "Sam",
    age: 20,
    city: "Mumbai"
};

console.log(Object.keys(user).length);`,
            options: {
                a: "2",
                b: "3",
                c: "4",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Object.keys() returns an array containing the object's enumerable property names. There are three properties."
        },

        // Q9 - Destructuring
        {
            question: "What will be the output?",
            code: `const numbers = [10, 20, 30];
const [a, , c] = numbers;
console.log(a + c);`,
            options: {
                a: "30",
                b: "40",
                c: "50",
                d: "60"
            },
            correctAnswer: "b",
            explanation: "Array destructuring assigns 10 to a, skips the second element, and assigns 30 to c. Their sum is 40."
        },

        // Q10 - typeof NaN
        {
            question: "What will be the output?",
            code: `console.log(typeof NaN);`,
            options: {
                a: "NaN",
                b: "undefined",
                c: "number",
                d: "object"
            },
            correctAnswer: "c",
            explanation: "NaN means Not-a-Number, but JavaScript classifies it as a value of type number."
        },

        // Q11 - String Slicing
        {
            question: "What will be the output?",
            code: `const text = "JavaScript";
console.log(text.slice(4, 10));`,
            options: {
                a: "Script",
                b: "Java",
                c: "aScript",
                d: "JavaScript"
            },
            correctAnswer: "a",
            explanation: "slice(4, 10) extracts characters from index 4 up to, but not including, index 10. The result is Script."
        },

        // Q12 - Array push()
        {
            question: "What will be the output?",
            code: `const fruits = ["Apple", "Mango"];
fruits.push("Orange");
console.log(fruits.length);`,
            options: {
                a: "2",
                b: "3",
                c: "4",
                d: "undefined"
            },
            correctAnswer: "b",
            explanation: "push() adds an element to the end of an array. The array now contains three elements."
        },

        // Q13 - for...of Loop
        {
            question: "What will be the output?",
            code: `const word = "JS";

for (const letter of word) {
    console.log(letter);
}`,
            options: {
                a: "JS on one line",
                b: "J and S on separate lines",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "A for...of loop iterates over the values of an iterable. Each character of the string is printed separately."
        }
    ],


    /* =========================================
       INTERMEDIATE QUESTIONS
    ========================================= */

    Intermediate: [

        // Q1 - Floating Point Precision
        {
            question: "What will be the output?",
            code: `console.log(0.1 + 0.2 === 0.3);`,
            options: {
                a: "true",
                b: "false",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Floating-point arithmetic produces 0.30000000000000004 instead of exactly 0.3. Therefore, strict equality returns false."
        },

        // Q2 - Type Coercion
        {
            question: "What will be the output?",
            code: `console.log("5" + 3);
console.log("5" - 3);`,
            options: {
                a: "8 and 2",
                b: "53 and 2",
                c: "53 and 53",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The + operator concatenates when a string is involved. The - operator converts the string to a number and performs subtraction."
        },

        // Q3 - typeof null
        {
            question: "What will be the output?",
            code: `console.log(typeof null);`,
            options: {
                a: "null",
                b: "undefined",
                c: "object",
                d: "number"
            },
            correctAnswer: "c",
            explanation: "typeof null returns 'object'. This is a historical JavaScript behaviour retained for backward compatibility."
        },

        // Q4 - Closure
        {
            question: "What will be the output?",
            code: `function outerFunction() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const closure = outerFunction();
closure();
closure();`,
            options: {
                a: "0 0",
                b: "1 1",
                c: "1 2",
                d: "2 2"
            },
            correctAnswer: "c",
            explanation: "The inner function remembers the count variable from its outer function even after outerFunction() has finished. This is called a closure."
        },

        // Q5 - Independent Closures
        {
            question: "What will be the output?",
            code: `function counter() {
    let c = 0;
    return () => ++c;
}

const a = counter();
const b = counter();

console.log(a(), a(), b());`,
            options: {
                a: "1 2 1",
                b: "1 1 2",
                c: "1 2 3",
                d: "0 1 0"
            },
            correctAnswer: "a",
            explanation: "Each call to counter() creates a separate closure with its own c variable. Therefore, a produces 1 and 2, while b produces 1."
        },

        // Q6 - var Hoisting
        {
            question: "What will be the output?",
            code: `var x = 1;

function show() {
    console.log(x);
    var x = 2;
}

show();`,
            options: {
                a: "1",
                b: "2",
                c: "undefined",
                d: "ReferenceError"
            },
            correctAnswer: "c",
            explanation: "The local var x declaration is hoisted to the top of the function, but its assignment remains in place. Therefore, the first console.log prints undefined."
        },

        // Q7 - Event Loop
        {
            question: "What will be the output?",
            code: `console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve()
    .then(() => console.log("C"))
    .then(() => console.log("D"));

console.log("E");`,
            options: {
                a: "A B C D E",
                b: "A E C D B",
                c: "A C D B E",
                d: "E A B C D"
            },
            correctAnswer: "b",
            explanation: "Synchronous code runs first, printing A and E. Promise callbacks are microtasks and run before the setTimeout callback, so C and D appear before B."
        },

        // Q8 - Type Coercion
        {
            question: "What will be the output?",
            code: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log(true + 1);`,
            options: {
                a: "33, 123, 2",
                b: "6, 6, 2",
                c: "33, 33, true",
                d: "123, 123, 1"
            },
            correctAnswer: "a",
            explanation: "1 + 2 is evaluated first as 3, then concatenated with '3' to produce '33'. The second expression concatenates from left to right to produce '123'. true converts to 1 in numeric addition, producing 2."
        },

        // Q9 - Rest Parameters
        {
            question: "What will be the output?",
            code: `function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(2, 3, 4));`,
            options: {
                a: "5",
                b: "9",
                c: "[2, 3, 4]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The rest parameter collects all arguments into an array. reduce() adds the elements and returns 9."
        },

        // Q10 - Spread Syntax
        {
            question: "What will be the output?",
            code: `const a = [1, 2];
const b = [...a, 3, 4];

console.log(b);`,
            options: {
                a: "[[1, 2], 3, 4]",
                b: "[1, 2, 3, 4]",
                c: "[3, 4]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The spread syntax expands the elements of array a into the new array."
        },

        // Q11 - Map
        {
            question: "What will be the output?",
            code: `const map = new Map();

map.set("name", "Alex");
map.set("age", 21);

console.log(map.get("name"));`,
            options: {
                a: "Alex",
                b: "name",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "Map stores key-value pairs. get('name') retrieves the value associated with that key."
        },

        // Q12 - Set
        {
            question: "What will be the output?",
            code: `const values = new Set([1, 2, 2, 3, 3]);
console.log(values.size);`,
            options: {
                a: "5",
                b: "4",
                c: "3",
                d: "2"
            },
            correctAnswer: "c",
            explanation: "A Set stores unique values only. The duplicate 2 and 3 are removed, leaving three values."
        },

        // Q13 - Optional Chaining
        {
            question: "What will be the output?",
            code: `const user = {
    profile: {
        name: "Alex"
    }
};

console.log(user.address?.city);`,
            options: {
                a: "null",
                b: "undefined",
                c: "ReferenceError",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Optional chaining stops property access when the value before ?. is null or undefined. It returns undefined instead of throwing an error."
        }
    ],


    /* =========================================
       HARD QUESTIONS
    ========================================= */

    Hard: [

        // Q1 - Async and Await
        {
            question: "What will be the output?",
            code: `async function one() {
    console.log("1");
    await two();
    console.log("2");
}

async function two() {
    console.log("3");
}

console.log("4");
one();
console.log("5");`,
            options: {
                a: "1 2 3 4 5",
                b: "4 1 3 5 2",
                c: "4 1 5 3 2",
                d: "4 5 1 2 3"
            },
            correctAnswer: "b",
            explanation: "The synchronous output is 4, 1, 3, 5. The await pauses the rest of one() until the awaited promise settles, so 2 is printed afterward."
        },

        // Q2 - Promise Chaining
        {
            question: "What will be the output?",
            code: `Promise.resolve(2)
    .then(x => x * 3)
    .then(x => {
        console.log(x);
        return x + 1;
    })
    .then(x => console.log(x));`,
            options: {
                a: "2 and 3",
                b: "6 and 7",
                c: "6 and 6",
                d: "3 and 7"
            },
            correctAnswer: "b",
            explanation: "The first then multiplies 2 by 3, producing 6. The next then prints 6 and returns 7. The final then prints 7."
        },

        // Q3 - Promise.all()
        {
            question: "What will be the output?",
            code: `Promise.all([
    Promise.resolve("A"),
    Promise.resolve("B"),
    Promise.resolve("C")
]).then(result => console.log(result));`,
            options: {
                a: '["C", "B", "A"]',
                b: '["A", "B", "C"]',
                c: "A B C separately",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Promise.all() fulfills when all input promises fulfill. The resulting array preserves the order of the input promises."
        },

        // Q4 - Generators
        {
            question: "What will be the output?",
            code: `function* numbers() {
    yield 10;
    yield 20;
}

const gen = numbers();

console.log(gen.next().value);
console.log(gen.next().done);`,
            options: {
                a: "10 and false",
                b: "10 and true",
                c: "20 and false",
                d: "undefined and true"
            },
            correctAnswer: "a",
            explanation: "The first next() returns 10. The second next() resumes the generator and returns 20. Since the generator has not finished, done is false."
        },

        // Q5 - Prototype Inheritance
        {
            question: "What will be the output?",
            code: `const parent = {
    greet: function() {
        return "Hello";
    }
};

const child = Object.create(parent);

console.log(child.greet());`,
            options: {
                a: "undefined",
                b: "Hello",
                c: "Error",
                d: "null"
            },
            correctAnswer: "b",
            explanation: "Object.create(parent) creates an object whose prototype is parent. The child can access the inherited greet() method."
        },

        // Q6 - Static Methods
        {
            question: "What will be the output?",
            code: `class Calculator {
    static add(a, b) {
        return a + b;
    }
}

console.log(Calculator.add(4, 5));`,
            options: {
                a: "9",
                b: "45",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "A static method belongs to the class itself. It can be called using Calculator.add() without creating an instance."
        },

        // Q7 - Function bind()
        {
            question: "What will be the output?",
            code: `const user = {
    name: "Mia"
};

function greet() {
    console.log(this.name);
}

const sayHello = greet.bind(user);
sayHello();`,
            options: {
                a: "undefined",
                b: "Mia",
                c: "user",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "bind() creates a new function with this permanently set to the supplied user object."
        },

        // Q8 - BigInt
        {
            question: "What will be the output?",
            code: `const a = 10n;
const b = 5n;

console.log(a + b);`,
            options: {
                a: "15",
                b: "15n",
                c: "105",
                d: "TypeError"
            },
            correctAnswer: "b",
            explanation: "Adding two BigInt values produces another BigInt. The console displays the result as 15n."
        },

        // Q9 - Custom Errors
        {
            question: "What will be the output?",
            code: `class MyError extends Error {}

try {
    throw new MyError("Problem");
} catch (error) {
    console.log(error instanceof MyError);
}`,
            options: {
                a: "true",
                b: "false",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "MyError extends Error, so an instance created with new MyError() is an instance of MyError."
        },

        // Q10 - Property Descriptors
        {
            question: "What will be the output?",
            code: `const obj = {};

Object.defineProperty(obj, "x", {
    value: 10,
    writable: false
});

console.log(
    Object.getOwnPropertyDescriptor(obj, "x").writable
);`,
            options: {
                a: "true",
                b: "false",
                c: "undefined",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The writable property is explicitly set to false. The property descriptor reports that the value cannot be reassigned."
        },

        // Q11 - Recursion
        {
            question: "What will be the output?",
            code: `function factorial(n) {
    if (n === 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(4));`,
            options: {
                a: "10",
                b: "16",
                c: "24",
                d: "120"
            },
            correctAnswer: "c",
            explanation: "The function calls itself: 4 * 3 * 2 * 1 = 24. The condition n === 1 stops the recursion."
        },

        // Q12 - Promise Error Handling
        {
            question: "What will be the output?",
            code: `Promise.reject("Failed")
    .catch(error => {
        console.log(error);
        return "Recovered";
    })
    .then(value => console.log(value));`,
            options: {
                a: "Failed",
                b: "Recovered",
                c: "Failed, then Recovered",
                d: "Unhandled error"
            },
            correctAnswer: "c",
            explanation: "The rejected promise is handled by catch(), which prints Failed and returns 'Recovered'. The next then() receives that returned value and prints Recovered."
        }
    ]
};
