# Text Studio — Text Formatter

A modern, interactive text formatting application built with HTML, CSS, and vanilla JavaScript. Text Studio allows users to transform, clean, analyse, and copy text through a responsive and user-friendly interface.

## Features

- Convert text to uppercase
- Convert text to lowercase
- Capitalise the first character
- Remove unnecessary spaces
- Real-time character counter
- Real-time word counter
- Real-time line counter
- Copy text to the clipboard
- Clear text and reset statistics
- Responsive dark-themed interface

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Clipboard API

## JavaScript Concepts Practised

- Function declarations
- Parameters and arguments
- Return values
- Callback functions
- Variable scope
- Conditional statements
- For and while loops
- String manipulation
- DOM manipulation
- Event listeners
- Function reusability

## String Methods

| Method | Purpose |
|---|---|
| `toUpperCase()` | Convert text to uppercase |
| `toLowerCase()` | Convert text to lowercase |
| `charAt()` | Access a specific character |
| `slice()` | Extract part of a string |
| `trim()` | Remove leading and trailing whitespace |
| `replace()` | Replace unnecessary spaces |
| `includes()` | Check whether a string contains a specific value |
| `length` | Measure string length |

## Project Structure

- `index.html` — Application structure
- `index.css` — Styling and responsive design
- `index.js` — Application functionality
- `README.md` — Project documentation

## How It Works

The application uses reusable JavaScript functions to process and analyse text. Each formatting function accepts a string as an argument and returns the transformed result.

The statistics function updates the character, word, and line counters whenever the user enters, removes, or formats text.

## Learning Objectives

The main objective of this project was to strengthen my understanding of JavaScript functions, string methods, parameters, arguments, return values, and communication between functions.

The application was developed without external libraries, frameworks, arrays, or regular expressions.

## Known Limitations

- The word counter uses ordinary spaces as word separators.
- Some Unicode characters may be counted as multiple characters.
- Clipboard errors are not currently handled.
- The copy confirmation remains visible after successful copying.

## Project Status

Development completed. Final functional testing in progress.

## Author

Developed as part of my JavaScript learning journey.

## Live Demo 

https://aledjan1.github.io/Text-Formatter/

**Week 4 — Day 26 | JavaScript Fundamentals**
