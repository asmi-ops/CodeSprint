
const javaQuestions = {
    Easy: [
        {
            question: "What will be the output of this code?",
            code: `import java.util.*;

Set<Integer> s = new TreeSet<>();
s.add(10);
s.add(5);
System.out.println(s);`,
            options: {
                a: "[10, 5]",
                b: "[5, 10]",
                c: "[10]",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "TreeSet stores elements in natural ascending order. Therefore, 5 comes before 10."
        },
        {
            question: "What will be printed?",
            code: `import java.util.*;

List<Integer> list = new ArrayList<>();
list.add(1);
list.add(2);
System.out.println(list.size());`,
            options: {
                a: "1",
                b: "2",
                c: "0",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Two elements have been added to the list, so size() returns 2."
        },
        {
            question: "What happens when this code is executed?",
            code: `ArrayList<Integer> a = new ArrayList<>();
System.out.println(a.remove(0));`,
            options: {
                a: "0",
                b: "null",
                c: "false",
                d: "Exception"
            },
            correctAnswer: "d",
            explanation: "The list is empty. Removing an element at index 0 throws an IndexOutOfBoundsException."
        },
        {
            question: "What will be printed?",
            code: `String s = "Java";
System.out.println(s.substring(1, 1));`,
            options: {
                a: "J",
                b: "a",
                c: "Empty string",
                d: "Runtime error"
            },
            correctAnswer: "c",
            explanation: "substring(beginIndex, endIndex) returns an empty string when both indices are equal and within valid bounds."
        },
        {
            question: "What will be the output?",
            code: `String s = null;
System.out.println(s + "Dev");`,
            options: {
                a: "nullDev",
                b: "Dev",
                c: "NullPointerException",
                d: "Compilation error"
            },
            correctAnswer: "a",
            explanation: "When null is concatenated with a String using +, it is converted to the text null."
        },
        {
            question: "What will be printed?",
            code: `int[] arr = {10, 20, 30, 40};
System.out.println(arr[2]);`,
            options: {
                a: "10",
                b: "20",
                c: "30",
                d: "40"
            },
            correctAnswer: "c",
            explanation: "Java arrays use zero-based indexing. Index 2 refers to the third element, which is 30."
        },
        {
            question: "What will be the output?",
            code: `String s = "Code";
System.out.println(s.length());`,
            options: {
                a: "3",
                b: "4",
                c: "5",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "The length() method returns the number of characters in the String. Code contains 4 characters."
        },
        {
            question: "What will be printed?",
            code: `int x = 5;
System.out.println(x++);
System.out.println(x);`,
            options: {
                a: "5 then 5",
                b: "6 then 6",
                c: "5 then 6",
                d: "6 then 5"
            },
            correctAnswer: "c",
            explanation: "Post-increment uses the current value first and increments afterwards. The first print is 5, and the next is 6."
        },
        {
            question: "Which OOP concept involves keeping data private and providing controlled access through methods?",
            code: "",
            options: {
                a: "Inheritance",
                b: "Encapsulation",
                c: "Polymorphism",
                d: "Abstraction"
            },
            correctAnswer: "b",
            explanation: "Encapsulation bundles data and methods together and restricts direct access to internal data using access modifiers and methods."
        },
        {
            question: "What is the output?",
            code: `class Student {
    Student() {
        System.out.println("Hello");
    }
}

public class Test {
    public static void main(String[] args) {
        Student s = new Student();
    }
}`,
            options: {
                a: "Nothing",
                b: "Hello",
                c: "Student",
                d: "Compilation error"
            },
            correctAnswer: "b",
            explanation: "A constructor is automatically called when an object is created."
        },
        {
            question: "Which keyword is used by a Java class to inherit another class?",
            code: "",
            options: {
                a: "implements",
                b: "extends",
                c: "inherits",
                d: "super"
            },
            correctAnswer: "b",
            explanation: "The extends keyword establishes inheritance between a subclass and its superclass."
        }
    ],

    Intermediate: [
        {
            question: "What will be printed?",
            code: `String s = "Java";
s = s.concat("8").intern();
System.out.println(s == "Java8");`,
            options: {
                a: "true",
                b: "false",
                c: "Compilation error",
                d: "Runtime error"
            },
            correctAnswer: "a",
            explanation: "intern() returns the canonical String reference from the String pool. Both references point to the same pooled String, so == returns true."
        },
        {
            question: "What will be printed?",
            code: `String s1 = "Java";
String s2 = "Ja" + "va";
System.out.println(s1 == s2);`,
            options: {
                a: "true",
                b: "false",
                c: "Error",
                d: "Depends on JVM"
            },
            correctAnswer: "a",
            explanation: "The compiler combines constant String expressions at compile time. Both variables refer to the same pooled String literal."
        },
        {
            question: "What will be printed?",
            code: `public class Test {
    public static void main(String[] args) {
        Integer a = 128;
        Integer b = 128;
        System.out.println(a == b);
    }
}`,
            options: {
                a: "true",
                b: "false",
                c: "Compilation error",
                d: "Runtime exception"
            },
            correctAnswer: "b",
            explanation: "Java normally caches Integer objects from -128 to 127. Since 128 is outside this range, the two boxed values have different references. The == operator compares references here."
        },
        {
            question: "Which JVM option sets the maximum heap memory available to an application?",
            code: `java -Xms512m -Xmx2g -jar app.jar`,
            options: {
                a: "-Xms<size>",
                b: "-Xmx<size>",
                c: "-XX:InitialHeapSize",
                d: "-Xss<size>"
            },
            correctAnswer: "b",
            explanation: "-Xmx sets the maximum heap size. -Xms sets the initial heap size, while -Xss controls the thread stack size."
        },
        {
            question: "What will be the output?",
            code: `import java.util.*;

public class Test {
    public static void main(String[] args) {
        Map<String, Integer> map = new HashMap<>();
        map.put("A", 1);
        map.put("B", 2);
        map.put("A", 3);
        System.out.println(map.get("A") + ", " + map.size());
    }
}`,
            options: {
                a: "1, 2",
                b: "1, 3",
                c: "3, 2",
                d: "3, 3"
            },
            correctAnswer: "c",
            explanation: "HashMap does not allow duplicate keys. Adding key A again replaces its previous value with 3. There are still only two unique keys."
        },
        {
            question: "Which statement about Java Garbage Collection is correct?",
            code: "",
            options: {
                a: "System.gc() guarantees immediate garbage collection.",
                b: "Objects with finalize() are never collected.",
                c: "An object becomes eligible for GC when it is no longer reachable.",
                d: "GC only occurs when the application runs out of memory."
            },
            correctAnswer: "c",
            explanation: "An object becomes eligible for garbage collection when it can no longer be reached from any live reference. System.gc() is only a request, not a guarantee."
        },
        {
            question: "What will be printed?",
            code: `String s = "Hello";
s.concat(" World");
System.out.println(s);`,
            options: {
                a: "Hello World",
                b: "Hello",
                c: "World",
                d: "Compilation error"
            },
            correctAnswer: "b",
            explanation: "Strings are immutable in Java. concat() returns a new String, but its result is not assigned back to s."
        },
        {
            question: "What will be printed?",
            code: `import java.util.*;

Set<Integer> set = new HashSet<>();
set.add(10);
set.add(20);
set.add(10);

System.out.println(set.size());`,
            options: {
                a: "1",
                b: "2",
                c: "3",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "HashSet does not store duplicate elements. The second addition of 10 is ignored, leaving two unique elements."
        },
        {
            question: "What will be printed?",
            code: `class Test {
    static int x = 10;

    public static void main(String[] args) {
        Test a = new Test();
        Test b = new Test();

        a.x = 20;
        System.out.println(b.x);
    }
}`,
            options: {
                a: "10",
                b: "20",
                c: "0",
                d: "Error"
            },
            correctAnswer: "b",
            explanation: "Static variables belong to the class and are shared by all its objects. Changing x through a also changes the value seen through b."
        },
        {
            question: "What is the output?",
            code: `class Demo {
    Demo() {
        System.out.println("Default");
    }

    Demo(int x) {
        System.out.println("Parameterized");
    }
}

public class Test {
    public static void main(String[] args) {
        Demo d = new Demo(10);
    }
}`,
            options: {
                a: "Default",
                b: "Parameterized",
                c: "Default Parameterized",
                d: "Compilation error"
            },
            correctAnswer: "b",
            explanation: "The parameterized constructor is called because the object is created with an integer argument."
        },
        {
            question: "What will be printed?",
            code: `class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }
}

public class Test {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(2.5, 3.5));
    }
}`,
            options: {
                a: "5",
                b: "6.0",
                c: "5.0",
                d: "Compilation error"
            },
            correctAnswer: "b",
            explanation: "Method overloading allows methods to share a name but have different parameter lists. The double version is selected and returns 6.0."
        },
        {
            question: "What will be printed?",
            code: `class Student {
    int age;

    Student(int age) {
        this.age = age;
    }
}

public class Test {
    public static void main(String[] args) {
        Student s = new Student(20);
        System.out.println(s.age);
    }
}`,
            options: {
                a: "0",
                b: "20",
                c: "Compilation error",
                d: "null"
            },
            correctAnswer: "b",
            explanation: "this.age refers to the instance variable, while age refers to the constructor parameter. The constructor assigns 20 to the instance variable."
        }
    ],

    Hard: [
        {
            question: "What will be the output?",
            code: `import java.util.*;

class Employee {
    String name;
    int age;
    int salary;

    Employee(String name, int age, int salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }
}

class Test {
    public static void main(String[] args) {
        List<Employee> employees = Arrays.asList(
            new Employee("A", 25, 50000),
            new Employee("B", 25, 60000),
            new Employee("C", 30, 40000)
        );

        employees.sort(
            Comparator.comparingInt((Employee e) -> e.age)
                .thenComparingInt(e -> -e.salary)
        );

        for (Employee e : employees) {
            System.out.print(e.name + " ");
        }
    }
}`,
            options: {
                a: "ABC",
                b: "BAC",
                c: "CBA",
                d: "ACB"
            },
            correctAnswer: "b",
            explanation: "Employees are sorted by age in ascending order. For equal ages, negative salary sorts higher salaries first. Therefore B comes before A, followed by C."
        },
        {
            question: "Which statement about the output of this multithreading code is correct?",
            code: `public class Test {
    private static int counter = 0;

    public static void main(String[] args)
            throws InterruptedException {

        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter++;
        });

        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter++;
        });

        t1.start();
        t2.start();

        t1.join();
        t2.join();

        System.out.println(counter);
    }
}`,
            options: {
                a: "Always 2000",
                b: "Always 1000",
                c: "May print less than 2000 due to lost updates, but can also print 2000",
                d: "Compilation error"
            },
            correctAnswer: "c",
            explanation: "counter++ is not atomic. Concurrent updates can overwrite each other, causing lost updates. The final value may be less than 2000, although it can also reach 2000."
        },
        {
            question: "What will be printed?",
            code: `class Test {
    static void show(int x) {
        System.out.println("int");
    }

    static void show(double x) {
        System.out.println("double");
    }

    public static void main(String[] args) {
        show(5);
    }
}`,
            options: {
                a: "int",
                b: "double",
                c: "Compilation error",
                d: "Runtime error"
            },
            correctAnswer: "a",
            explanation: "Java selects the exact matching overloaded method. Since 5 is an int, show(int) is called instead of converting it to double."
        },
        {
            question: "What will be the output?",
            code: `public class Test {
    public static void main(String[] args) {
        try {
            System.out.print("A");
            int x = 10 / 0;
            System.out.print("B");
        } catch (ArithmeticException e) {
            System.out.print("C");
        } finally {
            System.out.print("D");
        }
    }
}`,
            options: {
                a: "ABCD",
                b: "ACD",
                c: "AD",
                d: "AC"
            },
            correctAnswer: "b",
            explanation: "A is printed first. Division by zero throws ArithmeticException, so B is skipped. The catch block prints C, and finally always executes and prints D."
        },
        {
            question: "What will be printed?",
            code: `class Parent {
    void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    void show() {
        System.out.println("Child");
    }
}

public class Test {
    public static void main(String[] args) {
        Parent obj = new Child();
        obj.show();
    }
}`,
            options: {
                a: "Parent",
                b: "Child",
                c: "Compilation error",
                d: "Runtime error"
            },
            correctAnswer: "b",
            explanation: "The method is overridden in Child. Java uses runtime polymorphism to call the overridden method belonging to the actual object."
        },
        {
            question: "What will be printed?",
            code: `class Animal {
    void sound() {
        System.out.println("Animal");
    }
}

class Dog extends Animal {
    void sound() {
        System.out.println("Dog");
    }
}

public class Test {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
            options: {
                a: "Animal",
                b: "Dog",
                c: "Compilation error",
                d: "Runtime error"
            },
            correctAnswer: "b",
            explanation: "The reference type is Animal, but the actual object is Dog. The overridden Dog method executes at runtime."
        },
        {
            question: "What will be printed?",
            code: `class Parent {
    static void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    static void show() {
        System.out.println("Child");
    }
}

public class Test {
    public static void main(String[] args) {
        Parent obj = new Child();
        obj.show();
    }
}`,
            options: {
                a: "Parent",
                b: "Child",
                c: "Compilation error",
                d: "Both"
            },
            correctAnswer: "a",
            explanation: "Static methods are hidden rather than overridden. The method is resolved using the reference type, which is Parent."
        },
        {
            question: "What will be printed?",
            code: `abstract class Shape {
    abstract void draw();
}

class Circle extends Shape {
    void draw() {
        System.out.println("Circle");
    }
}

public class Test {
    public static void main(String[] args) {
        Shape s = new Circle();
        s.draw();
    }
}`,
            options: {
                a: "Shape",
                b: "Circle",
                c: "Compilation error",
                d: "Nothing"
            },
            correctAnswer: "b",
            explanation: "An abstract class cannot be instantiated directly. Circle implements the abstract draw() method, so the Circle implementation executes."
        }
    ]
};
