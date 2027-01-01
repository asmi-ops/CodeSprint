
const pythonQuestions = {

    Easy: [

        // Q1 - String Equality
        {
            question: "What will be the output?",
            code: `a = "hello" + "world"
if a == "hello world":
    print("hy")
else:
    print("bye")`,
            options: {
                a: "hy",
                b: "bye",
                c: "none",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "'hello' + 'world' produces 'helloworld' without a space. Therefore, the condition is false and 'bye' is printed."
        },

        // Q2 - List append()
        {
            question: "What will be the output?",
            code: `x = [1, 2, 3]
x.append(4)
print(x)`,
            options: {
                a: "[1, 2, 3]",
                b: "[1, 2, 3, 4]",
                c: "(1, 2, 3, 4)",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "append() adds an element to the end of a list and modifies the list in place."
        },

        // Q3 - Integer Conversion
        {
            question: "What will be the output?",
            code: `a = int("7")
b = int(2.9)
print(a + b)`,
            options: {
                a: "10",
                b: "9",
                c: "9.9",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "int('7') gives 7 and int(2.9) gives 2. Therefore, 7 + 2 = 9."
        },

        // Q4 - String Slicing
        {
            question: "What will be the output?",
            code: `s = 'PYTHON'
print(s[1:4])
print(s[-1])
print(len(s) * 2)`,
            options: {
                a: "YTH, N, 12",
                b: "PYT, N, 12",
                c: "YTH, P, 12",
                d: "YTHO, N, 12"
            },
            correctAnswer: "a",
            explanation: "s[1:4] gives YTH, s[-1] gives N, and len(s) is 6. Therefore, 6 * 2 = 12."
        },

        // Q5 - String Repetition
        {
            question: "What will be the output?",
            code: `x = "7"
print(x * 2)`,
            options: {
                a: "14",
                b: "49",
                c: "77",
                d: "72"
            },
            correctAnswer: "c",
            explanation: "Multiplying a string by an integer repeats the string. '7' * 2 produces '77'."
        },

        // Q6 - Dynamic Typing
        {
            question: "What will be the output?",
            code: `x = 10
x = "Python"
print(type(x).__name__)`,
            options: {
                a: "int",
                b: "str",
                c: "float",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Python supports dynamic typing. After reassignment, x refers to a string, so its type is str."
        }

    ],

    Intermediate: [

        // Q7 - range() and Loops
        {
            question: "What will be the output?",
            code: `for i in range(3, 12, 4):
    print(i + i)
print('RAM')`,
            options: {
                a: "3 7 11 RAM",
                b: "6 14 22 RAM",
                c: "6 14 RAM",
                d: "6 14 22 26 RAM"
            },
            correctAnswer: "b",
            explanation: "range(3, 12, 4) generates 3, 7 and 11. Each value is doubled. RAM is printed once because its print statement is outside the loop."
        },

        // Q8 - String Aliasing
        {
            question: "What will be the output?",
            code: `s = "Python"
t = s
t += "Rocks"
print(s)`,
            options: {
                a: "PythonRocks",
                b: "Python",
                c: "Rocks",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Strings are immutable. t += 'Rocks' creates a new string and reassigns t. The value of s remains Python."
        },

        // Q9 - String Slicing and Reversal
        {
            question: "What will be the output?",
            code: `text = "INSTAGRAM"
result = text[1:8:2]
print(result[::-1])`,
            options: {
                a: "RASN",
                b: "AGTN",
                c: "NTGA",
                d: "MARG"
            },
            correctAnswer: "b",
            explanation: "text[1:8:2] selects N, T, G and A, producing NTGA. Reversing it gives AGTN."
        },

        // Q10 - List Rebinding
        {
            question: "What will be the output?",
            code: `a = [1, 2, 3]
b = a
a = a + [4]
print(b)`,
            options: {
                a: "[1, 2, 3, 4]",
                b: "[1, 2, 3]",
                c: "[4]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The + operator creates a new list and reassigns a. b still refers to the original list [1, 2, 3]."
        },

        // Q11 - Tuples
        {
            question: "What happens when this code is executed?",
            code: `x = (10, 20, 30)
x[1] = 50
print(x)`,
            options: {
                a: "(10, 50, 30)",
                b: "(10, 20, 30)",
                c: "TypeError",
                d: "IndexError"
            },
            correctAnswer: "c",
            explanation: "Tuples are immutable. Their elements cannot be changed after the tuple is created."
        },

        // Q12 - Sets
        {
            question: "What will be the output?",
            code: `numbers = [1, 2, 2, 3, 3, 3]
result = set(numbers)
print(len(result))`,
            options: {
                a: "6",
                b: "3",
                c: "2",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "A set stores only unique elements. The resulting set contains 1, 2 and 3, so its length is 3."
        },

        // Q13 - Dictionaries
        {
            question: "What will be the output?",
            code: `data = {"a": 10, "b": 20}
data["a"] = data["b"]
print(data)`,
            options: {
                a: '{"a": 10, "b": 20}',
                b: '{"a": 20, "b": 20}',
                c: '{"a": 10, "b": 10}',
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "data['b'] contains 20. This value is assigned to data['a'], replacing its previous value."
        }

    ],

    Hard: [

        // Q14 - Functions and Return
        {
            question: "What will be the output?",
            code: `def calculate(x):
    x * 2

result = calculate(5)
print(result)`,
            options: {
                a: "10",
                b: "5",
                c: "None",
                d: "Error"
            },
            correctAnswer: "c",
            explanation: "The function has no return statement. Python returns None by default."
        },

        // Q15 - Recursion
        {
            question: "What will be the output?",
            code: `def mystery(n):
    if n == 0:
        return 0
    return n + mystery(n - 1)

print(mystery(3))`,
            options: {
                a: "3",
                b: "5",
                c: "6",
                d: "9"
            },
            correctAnswer: "c",
            explanation: "The recursive calls calculate 3 + 2 + 1 + 0, which gives 6."
        },

        // Q16 - Binary Search
        {
            question: "How many iterations will the binary search loop execute?",
            code: `arr = [2, 4, 6, 8, 10, 12]
left = 0
right = len(arr) - 1
target = 8
count = 0

while left <= right:
    mid = (left + right) // 2
    count += 1

    if arr[mid] == target:
        break
    elif arr[mid] < target:
        left = mid + 1
    else:
        right = mid - 1

print(count)`,
            options: {
                a: "1",
                b: "2",
                c: "3",
                d: "4"
            },
            correctAnswer: "c",
            explanation: "The middle values checked are 6, 10 and 8. The target is found in the third iteration."
        },

        // Q17 - Mutable Default Arguments
        {
            question: "What will be the output?",
            code: `def add_item(x, items=[]):
    items.append(x)
    return items

print(add_item(1))
print(add_item(2))`,
            options: {
                a: "[1] then [2]",
                b: "[1] then [1, 2]",
                c: "[1, 2] then [1, 2]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Default arguments are evaluated once when the function is defined. The same list is reused in both calls."
        },

        // Q18 - Generators
        {
            question: "What will be the output?",
            code: `def numbers():
    yield 1
    yield 2
    yield 3

g = numbers()

print(next(g))
print(next(g))
print(next(g))`,
            options: {
                a: "1, 1, 1",
                b: "1, 2, 3",
                c: "0, 1, 2",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "A generator produces values one at a time. Each next() call returns the next yielded value."
        },

        // Q19 - Object-Oriented Python: Inheritance
        {
            question: "What will be the output?",
            code: `class Animal:
    def sound(self):
        print("Animal sound")

class Dog(Animal):
    pass

d = Dog()
d.sound()`,
            options: {
                a: "Error",
                b: "Animal sound",
                c: "Dog sound",
                d: "None"
            },
            correctAnswer: "b",
            explanation: "Dog inherits from Animal. Since Dog does not define its own sound() method, it uses the inherited method."
        }

    ]

};
