
const matlabQuestions = {

    // =====================================
    // EASY - 10 QUESTIONS
    // =====================================

    Easy: [

        // Q1 - Variables
        {
            question: "What will be displayed?",
            code: `x = 10;
y = 5;
z = x + y

`,
            options: {
                a: "10",
                b: "15",
                c: "5",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "z is assigned the sum of x and y. Since the statement has no semicolon, MATLAB displays z = 15."
        },

        // Q2 - Array Creation
        {
            question: "Which is the correct way to create a row vector containing 1, 2 and 3?",
            code: "",
            options: {
                a: "A = (1, 2, 3)",
                b: "A = [1 2 3]",
                c: "A = {1; 2; 3}",
                d: "A = <1 2 3>"
            },
            correctAnswer: "b",
            explanation: "Square brackets create numeric arrays. Spaces or commas separate columns in a row vector."
        },

        // Q3 - Indexing
        {
            question: "What is the output?",
            code: `A = [10 20 30 40];
disp(A(2))`,
            options: {
                a: "10",
                b: "20",
                c: "30",
                d: "40"
            },
            correctAnswer: "b",
            explanation: "MATLAB uses 1-based indexing. A(1) is 10 and A(2) is 20."
        },

        // Q4 - Length
        {
            question: "What does length(A) return?",
            code: `A = [2 4 6 8 10];
disp(length(A))`,
            options: {
                a: "4",
                b: "5",
                c: "10",
                d: "2"
            },
            correctAnswer: "b",
            explanation: "For a vector, length returns the number of elements. Here there are five elements."
        },

        // Q5 - Colon Operator
        {
            question: "What vector is created?",
            code: `A = 2:6;
disp(A)`,
            options: {
                a: "[2 3 4 5 6]",
                b: "[2 4 6]",
                c: "[1 2 3 4 5 6]",
                d: "[2 6]"
            },
            correctAnswer: "a",
            explanation: "The colon operator creates a sequence from 2 to 6 using a default step of 1."
        },

        // Q6 - Matrix Creation
        {
            question: "What is the size of matrix A?",
            code: `A = [1 2 3;
     4 5 6];`,
            options: {
                a: "3 x 2",
                b: "2 x 3",
                c: "2 x 2",
                d: "3 x 3"
            },
            correctAnswer: "b",
            explanation: "Semicolons separate rows. This matrix has two rows and three columns."
        },

        // Q7 - Comments
        {
            question: "Which symbol is used to write a single-line comment in MATLAB?",
            code: "",
            options: {
                a: "//",
                b: "/* */",
                c: "%",
                d: "#"
            },
            correctAnswer: "c",
            explanation: "The percent symbol (%) starts a comment in MATLAB. Text after it on that line is ignored."
        },

        // Q8 - Suppressing Output
        {
            question: "What happens when a statement ends with a semicolon?",
            code: `x = 25;`,
            options: {
                a: "The variable is deleted",
                b: "The output is suppressed in the Command Window",
                c: "The statement becomes a comment",
                d: "The program stops"
            },
            correctAnswer: "b",
            explanation: "A semicolon suppresses automatic display of the result. The variable is still created."
        },

        // Q9 - Basic Functions
        {
            question: "What is the result of this expression?",
            code: `disp(sqrt(81))`,
            options: {
                a: "8",
                b: "9",
                c: "18",
                d: "81"
            },
            correctAnswer: "b",
            explanation: "sqrt calculates the square root. The square root of 81 is 9."
        },

        // Q10 - Element Count
        {
            question: "What will numel(A) return?",
            code: `A = [1 2 3; 4 5 6];
disp(numel(A))`,
            options: {
                a: "2",
                b: "3",
                c: "5",
                d: "6"
            },
            correctAnswer: "d",
            explanation: "numel returns the total number of elements. This 2-by-3 matrix contains 6 elements."
        }
    ],


    // =====================================
    // INTERMEDIATE - 10 QUESTIONS
    // =====================================

    Intermediate: [

        // Q11 - Step in Colon Operator
        {
            question: "What is the output?",
            code: `A = 1:2:9;
disp(A)`,
            options: {
                a: "[1 2 3 4 5 6 7 8 9]",
                b: "[1 3 5 7 9]",
                c: "[2 4 6 8]",
                d: "[1 3 5 7]"
            },
            correctAnswer: "b",
            explanation: "The colon expression start:step:end creates values beginning at 1 and increasing by 2 until 9."
        },

        // Q12 - Matrix Indexing
        {
            question: "What will A(2,3) return?",
            code: `A = [1 2 3;
     4 5 6;
     7 8 9];

disp(A(2,3))`,
            options: {
                a: "3",
                b: "5",
                c: "6",
                d: "8"
            },
            correctAnswer: "c",
            explanation: "A(2,3) accesses the element in the second row and third column, which is 6."
        },

        // Q13 - Matrix Row
        {
            question: "What does A(2,:) select?",
            code: `A = [1 2 3;
     4 5 6;
     7 8 9];

disp(A(2,:))`,
            options: {
                a: "The second column",
                b: "The second row",
                c: "The entire matrix",
                d: "Only the element 2"
            },
            correctAnswer: "b",
            explanation: "The colon represents all columns. A(2,:) selects every column in the second row."
        },

        // Q14 - Sum
        {
            question: "What is the output?",
            code: `A = [2 4 6 8];
disp(sum(A))`,
            options: {
                a: "8",
                b: "10",
                c: "20",
                d: "24"
            },
            correctAnswer: "d",
            explanation: "sum adds the elements of the vector: 2 + 4 + 6 + 8 = 20. Therefore, the correct answer is C."
        },

        // Q15 - Element-wise Multiplication
        {
            question: "What will be the output?",
            code: `A = [1 2 3];
B = [4 5 6];

disp(A .* B)`,
            options: {
                a: "[4 10 18]",
                b: "[5 7 9]",
                c: "[4 7 18]",
                d: "30"
            },
            correctAnswer: "a",
            explanation: "The dot before the multiplication operator performs element-wise multiplication: 1*4, 2*5 and 3*6."
        },

        // Q16 - If Else
        {
            question: "What will be displayed?",
            code: `x = 12;

if x > 10
    disp('Big')
else
    disp('Small')
end`,
            options: {
                a: "Small",
                b: "Big",
                c: "12",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Since 12 is greater than 10, the if condition is true and Big is displayed."
        },

        // Q17 - For Loop
        {
            question: "What is the final value of total?",
            code: `total = 0;

for i = 1:4
    total = total + i;
end

disp(total)`,
            options: {
                a: "4",
                b: "6",
                c: "10",
                d: "15"
            },
            correctAnswer: "c",
            explanation: "The loop adds 1 + 2 + 3 + 4. The final total is 10."
        },

        // Q18 - Logical Indexing
        {
            question: "What will A(A > 5) return?",
            code: `A = [2 5 8 10 3];
disp(A(A > 5))`,
            options: {
                a: "[2 3]",
                b: "[5 8]",
                c: "[8 10]",
                d: "[2 5 3]"
            },
            correctAnswer: "c",
            explanation: "A > 5 creates a logical array. Logical indexing selects the elements where the condition is true: 8 and 10."
        },

        // Q19 - Size Function
        {
            question: "What does size(A) return?",
            code: `A = [1 2 3;
     4 5 6];

disp(size(A))`,
            options: {
                a: "[2 3]",
                b: "[3 2]",
                c: "6",
                d: "[1 6]"
            },
            correctAnswer: "a",
            explanation: "size returns the dimensions of the matrix as [number of rows, number of columns]."
        },

        // Q20 - Functions
        {
            question: "What will this anonymous function return?",
            code: `square = @(x) x.^2;
disp(square(4))`,
            options: {
                a: "8",
                b: "12",
                c: "16",
                d: "4"
            },
            correctAnswer: "c",
            explanation: "The @ symbol creates an anonymous function. It squares its input using the element-wise power operator. 4 squared is 16."
        }
    ],


    // =====================================
    // HARD - 10 QUESTIONS
    // =====================================

    Hard: [

        // Q21 - Linear Indexing
        {
            question: "What will A(3) return?",
            code: `A = [1 2 3;
     4 5 6];

disp(A(3))`,
            options: {
                a: "3",
                b: "4",
                c: "5",
                d: "6"
            },
            correctAnswer: "b",
            explanation: "MATLAB uses column-major linear indexing. The elements are visited as 1, 4, 2, 5, 3, 6. The third element is 2. Therefore, the correct answer is A."
        },

        // Q22 - Matrix Multiplication
        {
            question: "What is the output?",
            code: `A = [1 2; 3 4];
B = [2 0; 0 2];

disp(A * B)`,
            options: {
                a: "[2 4; 6 8]",
                b: "[3 2; 5 4]",
                c: "[2 0; 0 2]",
                d: "[1 4; 3 8]"
            },
            correctAnswer: "a",
            explanation: "The * operator performs matrix multiplication. Multiplying A by twice the identity matrix doubles every element of A."
        },

        // Q23 - Matrix vs Element-wise Power
        {
            question: "What is the output?",
            code: `A = [1 2 3];
disp(A.^2)`,
            options: {
                a: "[1 4 9]",
                b: "[1 2 3]",
                c: "[2 4 6]",
                d: "14"
            },
            correctAnswer: "a",
            explanation: "The .^ operator squares each element independently: 1 squared, 2 squared and 3 squared."
        },

        // Q24 - Transpose
        {
            question: "What will A' produce?",
            code: `A = [1 2 3;
     4 5 6];

disp(A')`,
            options: {
                a: "[1 2 3; 4 5 6]",
                b: "[1 4; 2 5; 3 6]",
                c: "[4 5 6; 1 2 3]",
                d: "[1 2; 3 4; 5 6]"
            },
            correctAnswer: "b",
            explanation: "The apostrophe operator transposes a real matrix by swapping its rows and columns. A 2-by-3 matrix becomes a 3-by-2 matrix."
        },

        // Q25 - Find
        {
            question: "What does find(A > 5) return?",
            code: `A = [2 8 4 10];
disp(find(A > 5))`,
            options: {
                a: "[2 4]",
                b: "[8 10]",
                c: "[1 3]",
                d: "[2 3]"
            },
            correctAnswer: "a",
            explanation: "find returns the indices of elements where the condition is true. The values 8 and 10 occur at positions 2 and 4."
        },

        // Q26 - Cell Arrays
        {
            question: "What will C{2} return?",
            code: `C = {10, 'Hello', 30};
disp(C{2})`,
            options: {
                a: "10",
                b: "Hello",
                c: "30",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Curly braces access the contents of a cell. C{2} returns the content of the second cell, which is Hello."
        },

        // Q27 - End Keyword
        {
            question: "What does A(end) access?",
            code: `A = [5 10 15 20];
disp(A(end))`,
            options: {
                a: "5",
                b: "10",
                c: "15",
                d: "20"
            },
            correctAnswer: "d",
            explanation: "The end keyword refers to the last index in the dimension being indexed. Here, it accesses the last element, 20."
        },

        // Q28 - Preallocation
        {
            question: "Why is zeros(1,100) commonly used before filling an array in a loop?",
            code: `A = zeros(1,100);

for k = 1:100
    A(k) = k^2;
end`,
            options: {
                a: "To delete all previous variables",
                b: "To preallocate memory for the array",
                c: "To sort the array",
                d: "To make all values random"
            },
            correctAnswer: "b",
            explanation: "zeros creates an array of the required size in advance. Preallocation can improve performance by avoiding repeated array resizing."
        },

        // Q29 - Multiple Conditions
        {
            question: "What will be displayed?",
            code: `x = [2 4 6 8];

result = sum(x(x > 4));

disp(result)`,
            options: {
                a: "6",
                b: "8",
                c: "14",
                d: "20"
            },
            correctAnswer: "c",
            explanation: "The condition x > 4 selects 6 and 8. Their sum is 14."
        },

        // Q30 - Anonymous Function with Vector
        {
            question: "What will be the output?",
            code: `f = @(x) x.^2 + 1;

A = [1 2 3];

disp(f(A))`,
            options: {
                a: "[2 5 10]",
                b: "[1 4 9]",
                c: "[3 5 7]",
                d: "14"
            },
            correctAnswer: "a",
            explanation: "The anonymous function squares each element and adds 1. The result is [2 5 10]. The dot operator allows the function to work element by element on a vector."
        }
    ]
};
