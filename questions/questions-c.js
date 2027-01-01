
const cQuestions = {
    Easy: [
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int x = 5;
    printf("%d", x++);
    return 0;
}`,
            options: {
                a: "5",
                b: "6",
                c: "4",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "Post-increment returns the current value first and then increments x. Therefore, 5 is printed."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d", add(5, 3));
    return 0;
}`,
            options: {
                a: "5",
                b: "8",
                c: "15",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The function adds 5 and 3 and returns 8."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

void greet() {
    printf("Hello ");
}

int main() {
    greet();
    greet();
    return 0;
}`,
            options: {
                a: "Hello",
                b: "Hello Hello",
                c: "Hello Hello Hello",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The greet() function is called twice, so Hello is printed twice."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char word[] = "CAT";
    printf("%c", word[1]);
    return 0;
}`,
            options: {
                a: "C",
                b: "A",
                c: "T",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Array indexing starts at 0. word[1] accesses the second character, A."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40};
    printf("%d", arr[3]);
    return 0;
}`,
            options: {
                a: "10",
                b: "30",
                c: "40",
                d: "Error"
            },
            correctAnswer: "c",
            explanation: "arr[3] accesses the fourth element because array indexing starts at 0."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int square(int n) {
    return n * n;
}

int main() {
    printf("%d", square(4));
    return 0;
}`,
            options: {
                a: "8",
                b: "12",
                c: "16",
                d: "Error"
            },
            correctAnswer: "c",
            explanation: "The square function multiplies 4 by itself, giving 16."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char word[] = "OpenAI";
    printf("%c", word[0]);
    return 0;
}`,
            options: {
                a: "O",
                b: "p",
                c: "A",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "word[0] accesses the first character of the string, which is O."
        }
    ],

    Intermediate: [
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>
#include <string.h>

int main() {
    printf("%zu", strlen("C Language"));
    return 0;
}`,
            options: {
                a: "9",
                b: "10",
                c: "11",
                d: "12"
            },
            correctAnswer: "b",
            explanation: "strlen() counts all characters, including the space, but excludes the null terminator. The length is 10."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char str[] = "Hello";
    str[0] = 'h';
    printf("%s", str);
    return 0;
}`,
            options: {
                a: "Hello",
                b: "hello",
                c: "h",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The first character H is replaced with lowercase h, so the resulting string is hello."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30};
    int n = sizeof(arr) / sizeof(arr[0]);
    printf("%d", n);
    return 0;
}`,
            options: {
                a: "2",
                b: "3",
                c: "4",
                d: "12"
            },
            correctAnswer: "b",
            explanation: "sizeof(arr) gives the total size of the array, while sizeof(arr[0]) gives the size of one element. Dividing them gives 3."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char str[] = "Hello World";
    printf("%c", str[6]);
    return 0;
}`,
            options: {
                a: "H",
                b: "W",
                c: "o",
                d: " "
            },
            correctAnswer: "b",
            explanation: "The character at index 6 is W because indexing starts at 0."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int arr[] = {5, 10, 15};
    printf("%d", arr[1] + arr[2]);
    return 0;
}`,
            options: {
                a: "15",
                b: "20",
                c: "25",
                d: "30"
            },
            correctAnswer: "c",
            explanation: "arr[1] is 10 and arr[2] is 15. Their sum is 25."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char str[] = "Code";
    int i = 0;

    while (str[i] != '\\0') {
        i++;
    }

    printf("%d", i);
    return 0;
}`,
            options: {
                a: "3",
                b: "4",
                c: "5",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The loop counts characters until it reaches the null terminator. Code contains 4 characters."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char str[] = "abc";
    str[1] = 'x';
    printf("%s", str);
    return 0;
}`,
            options: {
                a: "abc",
                b: "axc",
                c: "xbc",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The character at index 1, b, is replaced by x. The resulting string is axc."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    char first[] = "Hello";
    char second[] = "World";

    printf("%s %s", first, second);
    return 0;
}`,
            options: {
                a: "HelloWorld",
                b: "Hello World",
                c: "first second",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The two %s format specifiers print the two strings with a space between them."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int x = 5;
    int *ptr = &x;

    *ptr = 20;

    printf("%d", x);
    return 0;
}`,
            options: {
                a: "5",
                b: "10",
                c: "20",
                d: "Error"
            },
            correctAnswer: "c",
            explanation: "ptr stores the address of x. Using *ptr = 20 changes the value stored at that address, so x becomes 20."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "PYCodeAI";

    for (size_t i = 0; i < strlen(word); i++) {
        printf("%c\\n", word[i]);
    }

    return 0;
}`,
            options: {
                a: "Prints the entire word on one line",
                b: "Prints each character on a new line",
                c: "Prints only the first character",
                d: "Compilation error"
            },
            correctAnswer: "b",
            explanation: "The loop visits each character, and the newline character \\n prints each one on a separate line."
        }
    ],

    Hard: [
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int i = 4;

    while (i >= 0) {
        if (i == 2) {
            i--;
            continue;
        }

        if (i == 1) {
            break;
        }

        printf("%d ", i);
        i--;
    }

    return 0;
}`,
            options: {
                a: "4 3 1 0",
                b: "4 3 0",
                c: "4 3 2 1",
                d: "4 0 3 1"
            },
            correctAnswer: "b",
            explanation: "The loop prints 4 and 3. When i is 2, continue skips the print. When i becomes 1, break terminates the loop. Therefore, the output is 4 3."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int rows = 3;
    int cols = 4;

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (i == 0 || i == rows - 1 ||
                j == 0 || j == cols - 1) {
                printf("* ");
            } else {
                printf("  ");
            }
        }
        printf("\\n");
    }

    return 0;
}`,
            options: {
                a: "A filled rectangle",
                b: "A triangle",
                c: "A hollow rectangle",
                d: "A square"
            },
            correctAnswer: "c",
            explanation: "The condition prints stars only on the first and last rows and the first and last columns, creating a hollow rectangle."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30};
    int *ptr = arr;

    ptr++;
    printf("%d", (int)(ptr - arr));

    return 0;
}`,
            options: {
                a: "0",
                b: "1",
                c: "2",
                d: "20"
            },
            correctAnswer: "b",
            explanation: "ptr++ moves the pointer to the next integer element. Subtracting arr from ptr gives the difference of 1 element."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int a = 5, b = 10, c = 15;

    int result = (a > b) ? a :
                 (b > c) ? b : c;

    printf("%d", result);
    return 0;
}`,
            options: {
                a: "5",
                b: "10",
                c: "15",
                d: "Error"
            },
            correctAnswer: "c",
            explanation: "The first condition is false, so the second condition is checked. b > c is also false, so c (15) is selected."
        },
        {
            question: "What is the value of i after this code executes?",
            code: `#include <stdio.h>

int main() {
    int i = 5;

    sizeof(i++);

    printf("%d", i);
    return 0;
}`,
            options: {
                a: "5",
                b: "6",
                c: "0",
                d: "Error"
            },
            correctAnswer: "a",
            explanation: "The operand of sizeof is not evaluated here because i is an ordinary int expression. Therefore, i++ is not executed and i remains 5."
        },
        {
            question: "What is the output of this code?",
            code: `#include <stdio.h>

int main() {
    int a = 1, b = 1;

    int c = a++ || b++;

    printf("a = %d, b = %d, c = %d", a, b, c);

    return 0;
}`,
            options: {
                a: "a = 2, b = 2, c = 1",
                b: "a = 1, b = 2, c = 0",
                c: "a = 2, b = 1, c = 1",
                d: "a = 1, b = 1, c = 1"
            },
            correctAnswer: "c",
            explanation: "a++ evaluates to 1, which is true. Because || uses short-circuit evaluation, b++ is not executed. a becomes 2, b remains 1, and c is 1."
        }
    ]
};
