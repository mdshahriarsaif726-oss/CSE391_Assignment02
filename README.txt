Assignment2-
├── index.html      -> Main HTML page containing all sections
├── style.css       -> All styling for the page
├── fortune.js       -> Logic for the Fortune Generator
├── converter.js     -> Logic for the Weight Converter
├── stopwatch.js      -> Logic for the Stopwatch
├── todo.js          -> Logic for the To-Do List
└── README.txt      -> This file

EXPLANATION OF EACH QUESTION:

Question 1 - Fortune Generator
A random fortune from an array of 12 fortunes is shown every time the page
loads. Next to the fortune box are four solid color-block buttons (green,
yellow, blue, orange). Clicking a block applies that theme to the box,
changing the font color, background color, border color, font size, and
font family all at once. Each theme's colors are chosen for good contrast
between text and background.

Weight Converter
The user types a number and selects a conversion type from a dropdown
(Pounds to Kilograms or Kilograms to Pounds). Clicking "Convert" runs the
convert() function which calculates the result using:
1 pound = 0.4536 kg
1 kilogram = 2.2046 pounds
The result is displayed inside a span next to the button.

Question 2 - Stopwatch
The stopwatch starts at 0 and increases by 3 every second (3, 6, 9, ... 30).
It automatically stops once it reaches 30. If Stop is clicked before
reaching 30, clicking Start again resumes counting from the value it
stopped at. Reset sets the value back to 0.

Question 3 - To-Do List
Users can type a task and click "Add Task" to add it to the list. Each
task has a checkbox to mark it as completed (shown with strikethrough
text) and a Delete button to remove it. All tasks and their completed
state are saved in localStorage, so they remain after refreshing the
page.