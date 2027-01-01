
const cppQuestions = {

    // =====================================
    // EASY - 5 QUESTIONS
    // =====================================

    Easy: [

        // Q1 - Logical OR
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 8;

    if (a < 5 || a > 10)
        cout << "Yes";
    else
        cout << "No";

    return 0;
}`,
            options: {
                a: "Yes",
                b: "No",
                c: "8",
                d: "Compilation Error"
            },
            correctAnswer: "b",
            explanation: "Both conditions are false: 8 is not less than 5 and is not greater than 10. Therefore, the else block executes."
        },

        // Q2 - Array Pointer Arithmetic
        {
            question: "What will be printed?",
            code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {17, 28, 39};
    int* ptr = arr;

    ptr++;

    cout << *ptr;
    return 0;
}`,
            options: {
                a: "17",
                b: "28",
                c: "39",
                d: "Memory Error"
            },
            correctAnswer: "b",
            explanation: "The pointer initially points to arr[0]. After ptr++, it points to arr[1], whose value is 28."
        },

        // Q3 - Vector Loop
        {
            question: "What is the output?",
            code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {1, 2, 3, 4, 5};
    int total = 0;

    for (int i = 0; i < numbers.size(); i++) {
        if (numbers[i] % 2 != 0) {
            total += numbers[i] * 2;
        }
    }

    cout << total;
    return 0;
}`,
            options: {
                a: "15",
                b: "18",
                c: "12",
                d: "30"
            },
            correctAnswer: "d",
            explanation: "The odd numbers are 1, 3 and 5. Each is multiplied by 2, giving 2 + 6 + 10 = 18. Therefore, the correct answer is B."
        },

        // Q4 - Stray Semicolon
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

int main() {
    int x = 7;

    if (x > 20);
        cout << "Hello";
    else
        cout << "World";

    return 0;
}`,
            options: {
                a: "World",
                b: "Hello",
                c: "HelloWorld",
                d: "Compilation Error"
            },
            correctAnswer: "d",
            explanation: "The semicolon ends the if statement immediately. The following cout becomes an independent statement, so the else has no matching if. This causes a compilation error."
        },

        // Q5 - New: Integer Division
        {
            question: "What will be printed?",
            code: `#include <iostream>
using namespace std;

int main() {
    int a = 7;
    int b = 2;

    cout << a / b;
    return 0;
}`,
            options: {
                a: "3.5",
                b: "3",
                c: "4",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Both operands are integers, so integer division is performed. The decimal part is discarded and the result is 3."
        }
    ],


    // =====================================
    // INTERMEDIATE - 5 QUESTIONS
    // =====================================

    Intermediate: [

        // Q1 - Pointer Arithmetic on String
        {
            question: "What will be printed?",
            code: `#include <iostream>
using namespace std;

int main() {
    const char* str = "HELLO";
    const char* p = str + 1;

    cout << p;
    return 0;
}`,
            options: {
                a: "HELLO",
                b: "ELLO",
                c: "H",
                d: "Compilation Error"
            },
            correctAnswer: "b",
            explanation: "str + 1 points to the second character, E. Printing a character pointer with cout displays the string from that position, so the output is ELLO."
        },

        // Q2 - Variable Shadowing
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

int main() {
    {
        int x = 5;

        {
            int x = 10;
            cout << x << " ";
        }

        cout << x;
    }

    return 0;
}`,
            options: {
                a: "10 5",
                b: "5 10",
                c: "10 10",
                d: "5 5"
            },
            correctAnswer: "a",
            explanation: "The inner x shadows the outer x. Inside the inner block, x is 10. After leaving that block, the outer x is visible again and its value is 5."
        },

        // Q3 - sizeof vs strlen
        {
            question: "What will be the output?",
            code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char str[] = "Hello\\0World";

    cout << sizeof(str) << " " << strlen(str);
    return 0;
}`,
            options: {
                a: "12 5",
                b: "11 5",
                c: "6 5",
                d: "12 11"
            },
            correctAnswer: "a",
            explanation: "The array contains 11 visible characters including the explicit null character, plus the compiler-added terminating null character. sizeof gives 12. strlen stops at the first null character and gives 5."
        },

        // Q4 - Nested printf
        {
            question: "What is printed by this code?",
            code: `#include <cstdio>

int main() {
    printf("%d\\n", printf("hello"));
    return 0;
}`,
            options: {
                a: "hello",
                b: "5",
                c: "hello followed by 5 on the next line",
                d: "Compilation Error"
            },
            correctAnswer: "c",
            explanation: "The inner printf prints hello and returns the number of characters printed, which is 5. The outer printf then prints 5 on the next line."
        },

        // Q5 - New: Reference
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int& ref = x;

    ref = 25;

    cout << x;
    return 0;
}`,
            options: {
                a: "10",
                b: "25",
                c: "0",
                d: "Compilation Error"
            },
            correctAnswer: "b",
            explanation: "ref is a reference to x. Changing ref also changes the original variable x, so the output is 25."
        }
    ],


    // =====================================
    // HARD - 5 QUESTIONS
    // =====================================

    Hard: [

        // Q1 - Loop and Break
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

int main() {
    int x = 4, y = 0;

    while (x >= 0) {
        if (x == y)
            break;
        else
            cout << x << " " << y << " ";

        x--;
        y++;
    }

    return 0;
}`,
            options: {
                a: "4 0 3 1 2 2",
                b: "4 0",
                c: "3 1",
                d: "4 0 3 1"
            },
            correctAnswer: "d",
            explanation: "The loop prints 4 0, then 3 1. When x and y both become 2, the break statement executes before printing them. The output is 4 0 3 1."
        },

        // Q2 - Macro and Post Increment
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

#define MAX(a,b) ((a)>(b)?(a):(b))

int main() {
    int i = 5, j = 3;

    int m = MAX(i++, j++);

    cout << m << " " << i << " " << j;
    return 0;
}`,
            options: {
                a: "5 6 4",
                b: "6 6 4",
                c: "6 7 4",
                d: "7 7 4"
            },
            correctAnswer: "c",
            explanation: "The macro evaluates i++ and j++ in the comparison. Since 5 > 3 is true, the true branch evaluates i++ again. Therefore m = 6, i = 7 and j = 4."
        },

        // Q3 - New: Function Overloading
        {
            question: "Which function will be called?",
            code: `#include <iostream>
using namespace std;

void show(int x) {
    cout << "Integer";
}

void show(double x) {
    cout << "Double";
}

int main() {
    show(5.5);
    return 0;
}`,
            options: {
                a: "Integer",
                b: "Double",
                c: "Both",
                d: "Compilation Error"
            },
            correctAnswer: "b",
            explanation: "The value 5.5 is a double literal. C++ selects the overloaded function that accepts a double."
        },

        // Q4 - New: Constructor and Inheritance
        {
            question: "What will be the output?",
            code: `#include <iostream>
using namespace std;

class A {
public:
    A() {
        cout << "A ";
    }
};

class B : public A {
public:
    B() {
        cout << "B";
    }
};

int main() {
    B obj;
    return 0;
}`,
            options: {
                a: "B A",
                b: "A B",
                c: "A",
                d: "B"
            },
            correctAnswer: "b",
            explanation: "When an object of derived class B is created, the base class constructor A runs first, followed by the derived class constructor B."
        },

        // Q5 - New: Virtual Function
        {
            question: "What will be printed?",
            code: `#include <iostream>
using namespace std;

class Base {
public:
    virtual void show() {
        cout << "Base";
    }
};

class Derived : public Base {
public:
    void show() override {
        cout << "Derived";
    }
};

int main() {
    Base* ptr = new Derived();
    ptr->show();

    delete ptr;
    return 0;
}`,
            options: {
                a: "Base",
                b: "Derived",
                c: "BaseDerived",
                d: "Compilation Error"
            },
            correctAnswer: "b",
            explanation: "The show() function is virtual. Runtime polymorphism calls the overridden function in Derived, even though the pointer is of type Base."
        }
    ]
};
