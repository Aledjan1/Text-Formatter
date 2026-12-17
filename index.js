const uppercaseBtn = document.querySelector("#uppercase-btn");
const lowercaseBtn = document.querySelector("#lowercase-btn");
const capitalizeBtn = document.querySelector("#capitalize-btn");
const spacesBtn = document.querySelector("#spaces-btn");
const textInput = document.querySelector("#text-input");
const characterCount = document.querySelector("#character-count");
const wordCount = document.querySelector("#word-count");
const lineCount = document.querySelector("#line-count");
const clearBtn = document.querySelector("#clear-btn");
const copyBtn = document.querySelector("#copy-btn");

function toUppercase(text) {
    return text.toUpperCase();
}

function toLowercase(text) {
    return text.toLowerCase();
}

function capitalize(text) {
    const firstSymbol = text.charAt(0).toUpperCase();
    const lastText = text.slice(1);
    return `${firstSymbol}${lastText}`;
}

function cleanSpaces(text) {
   let textBox = text.trim();
   while(textBox.includes("  ")) {
        textBox = textBox.replace("  ", " ");
   }
   return textBox;
}

function countCharacters(text) {
   return text.length;
}

function countWords(text) {
    text = cleanSpaces(text);
    if (text === "") {
        return 0;
    }
    let count = 1;
    for (let i=0; i<text.length; i++) {
        if (text[i] === " ") {
            count += 1;
        }
    }
    return count;
}

function countLines(text) {
    if (text === "") {
        return 0;
    }
    let count = 1;
    for (let i=0; i<text.length; i++) {
        if (text[i] === "\n") {
            count += 1;
        }
    }
    return count;
}

function updateStatistics() {
    const text = textInput.value;
    characterCount.textContent = countCharacters(text);
    wordCount.textContent = countWords(text);
    lineCount.textContent = countLines(text);
}

function clearText() {
    textInput.value = "";
    updateStatistics();
}

function copyText() {
    if (textInput.value === "") {
        return
    }
    navigator.clipboard.writeText(textInput.value).then(function () {
        copyBtn.textContent = "Copied!";
    });
}

function selectButton(button) {
    uppercaseBtn.classList.remove("active");
    lowercaseBtn.classList.remove("active");
    capitalizeBtn.classList.remove("active");
    spacesBtn.classList.remove("active");

    button.classList.add("active");
}

uppercaseBtn.addEventListener("click", function() {
    selectButton(uppercaseBtn);
    textInput.value = toUppercase(textInput.value);
    updateStatistics();
});

lowercaseBtn.addEventListener("click", function() {
    selectButton(lowercaseBtn);
    textInput.value = toLowercase(textInput.value);
    updateStatistics();
});

capitalizeBtn.addEventListener("click", function() {
    selectButton(capitalizeBtn);
    textInput.value = capitalize(textInput.value);
    updateStatistics();
});

spacesBtn.addEventListener("click", function() {
    selectButton(spacesBtn);
    textInput.value = cleanSpaces(textInput.value);
    updateStatistics();
});

textInput.addEventListener("input", updateStatistics);
clearBtn.addEventListener("click", clearText);
copyBtn.addEventListener("click", copyText);
