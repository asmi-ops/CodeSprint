
const htmlQuestions = {

    Easy: [

        // Q1 - Basic HTML structure
        {
            question: "Which tag is used for the largest heading in HTML?",
            code: "",
            options: {
                a: "<h6>",
                b: "<heading>",
                c: "<h1>",
                d: "<head>"
            },
            correctAnswer: "c",
            explanation: "<h1> represents the highest-level heading. <head> contains document metadata, not visible page headings."
        },

        // Q2 - Paragraph
        {
            question: "Which HTML tag creates a paragraph?",
            code: "",
            options: {
                a: "<para>",
                b: "<p>",
                c: "<paragraph>",
                d: "<text>"
            },
            correctAnswer: "b",
            explanation: "The <p> element is used to define a paragraph."
        },

        // Q3 - Links
        {
            question: "Which attribute specifies the destination of a hyperlink?",
            code: `<a href="https://example.com">Visit</a>`,
            options: {
                a: "src",
                b: "link",
                c: "href",
                d: "target"
            },
            correctAnswer: "c",
            explanation: "The href attribute specifies the URL that the hyperlink points to."
        },

        // Q4 - Images
        {
            question: "Which attribute provides alternative text for an image?",
            code: `<img src="cat.jpg" alt="A cat">`,
            options: {
                a: "title",
                b: "alt",
                c: "text",
                d: "description"
            },
            correctAnswer: "b",
            explanation: "The alt attribute provides alternative text when an image cannot be displayed and helps screen-reader users."
        },

        // Q5 - Lists
        {
            question: "Which tag creates an unordered list?",
            code: "",
            options: {
                a: "<ol>",
                b: "<li>",
                c: "<ul>",
                d: "<list>"
            },
            correctAnswer: "c",
            explanation: "<ul> creates an unordered list, while <ol> creates an ordered list."
        },

        // Q6 - Text formatting
        {
            question: "What will the following HTML display?",
            code: `<p>Hello <strong>World</strong></p>`,
            options: {
                a: "Hello World, both normal",
                b: "Hello World, with World bold",
                c: "Hello and World on separate lines",
                d: "An error"
            },
            correctAnswer: "b",
            explanation: "The <strong> element gives its content strong importance and is normally displayed in bold."
        },

        // Q7 - Line break
        {
            question: "Which HTML tag inserts a line break?",
            code: "",
            options: {
                a: "<break>",
                b: "<lb>",
                c: "<br>",
                d: "<newline>"
            },
            correctAnswer: "c",
            explanation: "The <br> element inserts a line break without starting a new paragraph."
        },

        // Q8 - Forms
        {
            question: "Which input type creates a checkbox?",
            code: "",
            options: {
                a: `type="radio"`,
                b: `type="check"`,
                c: `type="checkbox"`,
                d: `type="button"`
            },
            correctAnswer: "c",
            explanation: "input type checkbox creates a checkbox that users can select or deselect."
        },

        // Q9 - Document title
        {
            question: "Where is the page title written in HTML?",
            code: `<head>
    <title>CodeSprint</title>
</head>`,
            options: {
                a: "Inside body",
                b: "Inside head",
                c: "Inside footer",
                d: "Inside main"
            },
            correctAnswer: "b",
            explanation: "The title element belongs inside head and defines the title shown in the browser tab."
        },

        // Q10 - Semantic HTML
        {
            question: "Which element represents the main content of a webpage?",
            code: "",
            options: {
                a: "<section>",
                b: "<main>",
                c: "<footer>",
                d: "<aside>"
            },
            correctAnswer: "b",
            explanation: "The <main> element represents the dominant content of the document."
        }
    ],

    Intermediate: [

        // Q11 - Label association
        {
            question: "Which attribute connects a label to an input using the input's id?",
            code: `<label for="email">Email</label>
<input id="email" type="email">`,
            options: {
                a: "name",
                b: "class",
                c: "for",
                d: "value"
            },
            correctAnswer: "c",
            explanation: "The label's for attribute must match the input element's id."
        },

        // Q12 - Form submission
        {
            question: "What happens when a form is submitted using this button?",
            code: `<form action="/submit" method="get">
    <input name="user" value="Alex">
    <button type="submit">Send</button>
</form>`,
            options: {
                a: "The form sends a GET request to /submit",
                b: "The form sends a POST request",
                c: "The form is reset",
                d: "Nothing happens"
            },
            correctAnswer: "a",
            explanation: "The method attribute is get, so the browser submits the form data using a GET request."
        },

        // Q13 - Div vs span
        {
            question: "Which statement about div and span is correct?",
            code: "",
            options: {
                a: "Both are inline elements by default",
                b: "div is block-level and span is inline by default",
                c: "span is block-level and div is inline",
                d: "Both are semantic elements"
            },
            correctAnswer: "b",
            explanation: "A div is block-level by default, while span is an inline element."
        },

        // Q14 - Table structure
        {
            question: "Which HTML element represents a table header cell?",
            code: "",
            options: {
                a: "<td>",
                b: "<tr>",
                c: "<th>",
                d: "<thead>"
            },
            correctAnswer: "c",
            explanation: "The th element represents a header cell. td represents a regular data cell."
        },

        // Q15 - Data attributes
        {
            question: "How can JavaScript access the value of data-language?",
            code: `<button data-language="Python">Python</button>`,
            options: {
                a: "element.language",
                b: "element.dataset.language",
                c: "element.data.language",
                d: "element.getLanguage()"
            },
            correctAnswer: "b",
            explanation: "Custom data attributes can be accessed through the dataset property. data-language becomes dataset.language."
        },

        // Q16 - Script loading
        {
            question: "What does the defer attribute do to an external script?",
            code: `<script src="app.js" defer></script>`,
            options: {
                a: "It prevents the script from running",
                b: "It runs the script immediately before HTML parsing",
                c: "It downloads the script while parsing and executes it after parsing",
                d: "It executes the script repeatedly"
            },
            correctAnswer: "c",
            explanation: "A deferred external script downloads in parallel with HTML parsing and executes after the document has been parsed, before DOMContentLoaded."
        },

        // Q17 - Required attribute
        {
            question: "What does the required attribute do?",
            code: `<input type="text" required>`,
            options: {
                a: "Makes the input read-only",
                b: "Prevents normal form submission when the field is empty",
                c: "Hides the input",
                d: "Automatically fills the input"
            },
            correctAnswer: "b",
            explanation: "The required attribute makes the field mandatory for successful browser form validation."
        },

        // Q18 - Audio
        {
            question: "Which element embeds audio content in an HTML page?",
            code: "",
            options: {
                a: "<sound>",
                b: "<music>",
                c: "<audio>",
                d: "<media>"
            },
            correctAnswer: "c",
            explanation: "The audio element embeds sound content. Controls can be added to provide playback controls."
        },

        // Q19 - Table colspan
        {
            question: "What does colspan=\"2\" do in a table cell?",
            code: `<td colspan="2">Total</td>`,
            options: {
                a: "Makes the cell span two rows",
                b: "Makes the cell span two columns",
                c: "Creates two separate cells",
                d: "Hides the next column"
            },
            correctAnswer: "b",
            explanation: "The colspan attribute makes a table cell extend across multiple columns."
        },

        // Q20 - Semantic elements
        {
            question: "Which element is most appropriate for a website's navigation links?",
            code: "",
            options: {
                a: "<nav>",
                b: "<aside>",
                c: "<article>",
                d: "<figure>"
            },
            correctAnswer: "a",
            explanation: "The nav element represents a section containing major navigation links."
        }
    ],

    Hard: [

        // Q21 - Form disabled
        {
            question: "What happens to this input during normal form submission?",
            code: `<form>
    <input name="city" value="Mumbai" disabled>
    <button type="submit">Submit</button>
</form>`,
            options: {
                a: "city=Mumbai is submitted",
                b: "The input is excluded from form submission",
                c: "The form cannot be submitted",
                d: "The input becomes required"
            },
            correctAnswer: "b",
            explanation: "Disabled form controls are not submitted with the form. Unlike disabled, readonly controls can generally still be submitted."
        },

        // Q22 - Radio groups
        {
            question: "Why do these radio buttons allow only one selection?",
            code: `<input type="radio" name="color" value="red">
<input type="radio" name="color" value="blue">`,
            options: {
                a: "They have the same name",
                b: "They have different values",
                c: "They are both input elements",
                d: "Radio buttons never allow multiple selections"
            },
            correctAnswer: "a",
            explanation: "Radio buttons with the same name belong to the same group, allowing only one option in that group to be selected."
        },

        // Q23 - DOM structure
        {
            question: "Which element is the parent of the paragraph?",
            code: `<div>
    <section>
        <p>Hello</p>
    </section>
</div>`,
            options: {
                a: "div",
                b: "section",
                c: "body",
                d: "html"
            },
            correctAnswer: "b",
            explanation: "The section element directly contains the paragraph, making it the paragraph's parent."
        },

        // Q24 - Relative paths
        {
            question: "If index.html is in the root folder and image.png is inside an images folder, which path is correct?",
            code: "",
            options: {
                a: "/index.html/images/image.png",
                b: "images/image.png",
                c: "../index.html/image.png",
                d: "image/images.png"
            },
            correctAnswer: "b",
            explanation: "The relative path images/image.png points from index.html to the image inside the images folder."
        },

        // Q25 - Form method
        {
            question: "Which statement about GET and POST form methods is correct?",
            code: "",
            options: {
                a: "GET normally places form data in the URL query string",
                b: "POST always encrypts form data",
                c: "GET is used only for file uploads",
                d: "POST cannot send form data"
            },
            correctAnswer: "a",
            explanation: "GET normally places submitted data in the URL query string. POST sends data in the request body, but does not itself provide encryption."
        },

        // Q26 - Accessibility
        {
            question: "Why should an image containing meaningful information have descriptive alt text?",
            code: `<img src="chart.png" alt="Sales increased from 20 to 50">`,
            options: {
                a: "To change the image size",
                b: "To make the image load faster",
                c: "To provide its meaning to users who cannot see the image",
                d: "To add a hyperlink"
            },
            correctAnswer: "c",
            explanation: "Descriptive alt text communicates meaningful image content to screen-reader users and when the image cannot load."
        },

        // Q27 - Void elements
        {
            question: "Which of these is a void element in HTML?",
            code: "",
            options: {
                a: "<div>",
                b: "<p>",
                c: "<img>",
                d: "<section>"
            },
            correctAnswer: "c",
            explanation: "The img element is a void element. It cannot contain child content and does not have a closing tag."
        },

        // Q28 - Script execution
        {
            question: "What is a key difference between async and defer on external classic scripts?",
            code: "",
            options: {
                a: "Both always execute in document order",
                b: "async executes when downloaded; defer waits until HTML parsing finishes",
                c: "defer blocks HTML parsing while downloading",
                d: "async only works with inline scripts"
            },
            correctAnswer: "b",
            explanation: "An async script executes as soon as it finishes downloading, while a deferred classic script executes after HTML parsing. Deferred scripts preserve document order."
        },

        // Q29 - iframe
        {
            question: "Which attribute specifies the page displayed inside an iframe?",
            code: `<iframe src="page.html"></iframe>`,
            options: {
                a: "href",
                b: "link",
                c: "src",
                d: "target"
            },
            correctAnswer: "c",
            explanation: "The src attribute specifies the URL of the document embedded inside an iframe."
        },

        // Q30 - Metadata
        {
            question: "What is the purpose of the viewport meta tag?",
            code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
            options: {
                a: "To set the page background",
                b: "To help control the page's layout and scaling on mobile devices",
                c: "To create a navigation bar",
                d: "To load an external stylesheet"
            },
            correctAnswer: "b",
            explanation: "The viewport meta tag helps browsers size and scale the page appropriately for the device's viewport."
        }
    ]
};
