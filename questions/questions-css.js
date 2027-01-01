
const cssQuestions = {

    Easy: [

        // Q1 - Text colour
        {
            question: "Which CSS property changes the text colour?",
            code: "",
            options: {
                a: "font-style",
                b: "background",
                c: "color",
                d: "text-decoration"
            },
            correctAnswer: "c",
            explanation: "The color property sets the foreground colour of an element's text."
        },

        // Q2 - Background
        {
            question: "Which property changes an element's background colour?",
            code: "",
            options: {
                a: "background-color",
                b: "font-color",
                c: "text-color",
                d: "border-color"
            },
            correctAnswer: "a",
            explanation: "The background-color property sets the background colour of an element."
        },

        // Q3 - Class selector
        {
            question: "Which selector targets all elements with the class card?",
            code: "",
            options: {
                a: "#card",
                b: ".card",
                c: "card",
                d: "*card"
            },
            correctAnswer: "b",
            explanation: "A dot followed by a class name selects elements belonging to that class."
        },

        // Q4 - ID selector
        {
            question: "Which selector targets an element with id=\"header\"?",
            code: "",
            options: {
                a: ".header",
                b: "header",
                c: "#header",
                d: "*header"
            },
            correctAnswer: "c",
            explanation: "The # symbol is used to select an element by its id."
        },

        // Q5 - Font size
        {
            question: "Which property controls the size of text?",
            code: "",
            options: {
                a: "font-weight",
                b: "font-size",
                c: "text-size",
                d: "font-family"
            },
            correctAnswer: "b",
            explanation: "The font-size property controls the size of text."
        },

        // Q6 - Margin
        {
            question: "What does margin control?",
            code: "",
            options: {
                a: "Space inside an element's border",
                b: "Space outside an element's border",
                c: "Text colour",
                d: "Border thickness"
            },
            correctAnswer: "b",
            explanation: "Margin creates space outside an element's border."
        },

        // Q7 - Padding
        {
            question: "What does padding control?",
            code: "",
            options: {
                a: "Space between content and border",
                b: "Space between two elements",
                c: "Text alignment",
                d: "Border colour"
            },
            correctAnswer: "a",
            explanation: "Padding creates space between an element's content and its border."
        },

        // Q8 - Display
        {
            question: "Which display value makes an element behave as an inline element?",
            code: "",
            options: {
                a: "block",
                b: "grid",
                c: "inline",
                d: "flex"
            },
            correctAnswer: "c",
            explanation: "display: inline makes an element participate in inline layout."
        },

        // Q9 - Border
        {
            question: "Which property adds a border around an element?",
            code: "",
            options: {
                a: "outline-style",
                b: "border",
                c: "padding",
                d: "margin"
            },
            correctAnswer: "b",
            explanation: "The border property is a shorthand for border width, style and colour."
        },

        // Q10 - Hover
        {
            question: "Which pseudo-class applies styles when the pointer hovers over an element?",
            code: "",
            options: {
                a: "::before",
                b: ":active",
                c: ":hover",
                d: ":visited"
            },
            correctAnswer: "c",
            explanation: "The :hover pseudo-class applies styles when a pointing device designates an element."
        }
    ],

    Intermediate: [

        // Q11 - Box model
        {
            question: "What is the total width of this element using the default content-box model?",
            code: `div {
    width: 100px;
    padding: 10px;
    border: 5px solid black;
}`,
            options: {
                a: "100px",
                b: "110px",
                c: "120px",
                d: "130px"
            },
            correctAnswer: "d",
            explanation: "Total width is 100 + 10 + 10 + 5 + 5 = 130px. Horizontal padding and borders are added to the content width."
        },

        // Q12 - Flexbox
        {
            question: "What does justify-content: center do in a flex container?",
            code: `.container {
    display: flex;
    justify-content: center;
}`,
            options: {
                a: "Aligns items along the cross axis",
                b: "Centers items along the main axis",
                c: "Makes items vertical",
                d: "Adds space between items"
            },
            correctAnswer: "b",
            explanation: "justify-content aligns flex items along the main axis. With the default row direction, it centers them horizontally."
        },

        // Q13 - Position
        {
            question: "Which position value places an element relative to its nearest positioned ancestor?",
            code: "",
            options: {
                a: "static",
                b: "relative",
                c: "absolute",
                d: "sticky"
            },
            correctAnswer: "c",
            explanation: "An absolutely positioned element is positioned relative to its nearest positioned ancestor, if one exists."
        },

        // Q14 - Pseudo-element
        {
            question: "What does ::before create?",
            code: `.title::before {
    content: "★ ";
}`,
            options: {
                a: "A new HTML element in the DOM",
                b: "Generated content before the element's content",
                c: "A child input element",
                d: "A new CSS file"
            },
            correctAnswer: "b",
            explanation: "::before creates a generated pseudo-element that appears before the element's content. It does not create a normal DOM element."
        },

        // Q15 - Specificity
        {
            question: "Which selector has the highest specificity?",
            code: "",
            options: {
                a: ".card",
                b: "#card",
                c: "div.card",
                d: "div"
            },
            correctAnswer: "b",
            explanation: "An ID selector has higher specificity than a class selector or a type selector."
        },

        // Q16 - Inheritance
        {
            question: "Which property is normally inherited by child elements?",
            code: `body {
    color: blue;
}`,
            options: {
                a: "margin",
                b: "padding",
                c: "color",
                d: "border"
            },
            correctAnswer: "c",
            explanation: "The color property is inherited by default, so descendants normally inherit the body's text colour unless overridden."
        },

        // Q17 - Grid
        {
            question: "How many equal columns does this CSS create?",
            code: `.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}`,
            options: {
                a: "One",
                b: "Two",
                c: "Three",
                d: "Four"
            },
            correctAnswer: "c",
            explanation: "repeat(3, 1fr) creates three equal-width grid columns."
        },

        // Q18 - Units
        {
            question: "What does 2rem represent?",
            code: `div {
    font-size: 2rem;
}`,
            options: {
                a: "Twice the parent element's font size",
                b: "Twice the root element's font size",
                c: "Two pixels",
                d: "Two percent of the screen"
            },
            correctAnswer: "b",
            explanation: "The rem unit is relative to the font size of the root HTML element."
        },

        // Q19 - Visibility
        {
            question: "What happens when visibility: hidden is applied?",
            code: `.box {
    visibility: hidden;
}`,
            options: {
                a: "The element disappears and its layout space is removed",
                b: "The element becomes transparent but still takes up space",
                c: "The element moves behind other elements",
                d: "The element is deleted from the DOM"
            },
            correctAnswer: "b",
            explanation: "visibility: hidden hides the element but preserves the space it occupies in the layout."
        },

        // Q20 - Transition
        {
            question: "What does transition: 0.5s do?",
            code: `.box {
    transition: background-color 0.5s;
}`,
            options: {
                a: "Delays the page loading by 0.5 seconds",
                b: "Animates background-color changes over 0.5 seconds",
                c: "Repeats the animation 0.5 times",
                d: "Changes the element's width"
            },
            correctAnswer: "b",
            explanation: "The transition property smoothly animates changes to the specified CSS property over the given duration."
        }
    ],

    Hard: [

        // Q21 - Specificity comparison
        {
            question: "What colour will the paragraph have?",
            code: `<p id="text" class="message">Hello</p>

p {
    color: blue;
}

.message {
    color: green;
}

#text {
    color: red;
}`,
            options: {
                a: "Blue",
                b: "Green",
                c: "Red",
                d: "Black"
            },
            correctAnswer: "c",
            explanation: "The ID selector #text has higher specificity than the class and element selectors, so red wins."
        },

        // Q22 - Box sizing
        {
            question: "What is the total rendered width of this element?",
            code: `div {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    border: 5px solid black;
}`,
            options: {
                a: "200px",
                b: "225px",
                c: "250px",
                d: "150px"
            },
            correctAnswer: "a",
            explanation: "With border-box, the declared width includes content, padding and borders. The total width remains 200px."
        },

        // Q23 - Positioning
        {
            question: "What is the containing block for this absolutely positioned element?",
            code: `<div class="parent">
    <div class="child"></div>
</div>

.parent {
    position: relative;
}

.child {
    position: absolute;
    top: 0;
    left: 0;
}`,
            options: {
                a: "The browser window",
                b: "The nearest positioned ancestor, .parent",
                c: "The next sibling",
                d: "The body in every case"
            },
            correctAnswer: "b",
            explanation: "The relatively positioned parent establishes the containing block for its absolutely positioned child."
        },

        // Q24 - Flexbox direction
        {
            question: "What does align-items: center do here?",
            code: `.container {
    display: flex;
    flex-direction: column;
    align-items: center;
}`,
            options: {
                a: "Centers items vertically",
                b: "Centers items horizontally",
                c: "Moves items to the right",
                d: "Adds equal gaps between items"
            },
            correctAnswer: "b",
            explanation: "With flex-direction: column, the cross axis is horizontal. align-items: center centers items along that axis."
        },

        // Q25 - Z-index
        {
            question: "Which element appears on top when both elements overlap and participate in the same stacking context?",
            code: `.first {
    position: absolute;
    z-index: 2;
}

.second {
    position: absolute;
    z-index: 5;
}`,
            options: {
                a: ".first",
                b: ".second",
                c: "Both disappear",
                d: "Neither can overlap"
            },
            correctAnswer: "b",
            explanation: "Within the same stacking context, the positioned element with the higher z-index is painted above the one with the lower value."
        },

        // Q26 - Pseudo-class
        {
            question: "Which elements are selected by :nth-child(2)?",
            code: `<ul>
    <li>One</li>
    <li>Two</li>
    <li>Three</li>
</ul>

li:nth-child(2) {
    color: red;
}`,
            options: {
                a: "The first li",
                b: "The second li",
                c: "The third li",
                d: "All li elements"
            },
            correctAnswer: "b",
            explanation: ":nth-child(2) selects an element that is the second child of its parent."
        },

        // Q27 - Media queries
        {
            question: "When will this media query apply?",
            code: `@media (max-width: 600px) {
    body {
        background: red;
    }
}`,
            options: {
                a: "When the viewport is wider than 600px",
                b: "When the viewport width is 600px or less",
                c: "Only on desktop",
                d: "Only when the page is printed"
            },
            correctAnswer: "b",
            explanation: "max-width: 600px applies when the viewport width is 600px or smaller."
        },

        // Q28 - CSS variables
        {
            question: "What colour will the heading have?",
            code: `:root {
    --main-color: purple;
}

h1 {
    color: var(--main-color);
}`,
            options: {
                a: "Red",
                b: "Blue",
                c: "Purple",
                d: "Black"
            },
            correctAnswer: "c",
            explanation: "The custom property --main-color is defined on :root and used through var(--main-color), so the heading becomes purple."
        },

        // Q29 - Transform
        {
            question: "What does transform: translateX(20px) do?",
            code: `.box {
    transform: translateX(20px);
}`,
            options: {
                a: "Moves the element 20px to the right",
                b: "Moves the element 20px down",
                c: "Increases its width by 20px",
                d: "Rotates the element 20 degrees"
            },
            correctAnswer: "a",
            explanation: "translateX moves an element along the horizontal axis. A positive value moves it to the right."
        },

        // Q30 - Animation
        {
            question: "How many times will this animation run?",
            code: `@keyframes move {
    from { left: 0; }
    to { left: 100px; }
}

.box {
    position: relative;
    animation: move 2s infinite;
}`,
            options: {
                a: "Once",
                b: "Twice",
                c: "Three times",
                d: "Continuously until stopped"
            },
            correctAnswer: "d",
            explanation: "The infinite keyword makes the animation repeat indefinitely."
        }
    ]
};
