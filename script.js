const typingText = document.querySelector(".typing-text p");//This is very specific. It tells the browser: "First, find the element with class="typing-text", and then find the <p> element that is inside of it."
const input = document.querySelector(".wrapper .input-field");//The hidden <input type="text"> field that captures all keyboard input. It's invisible to the user
const time = document.querySelector(".time span b");
const mistakes = document.querySelector(".mistake span");
const wpm = document.querySelector(".wpm span");
const cpm = document.querySelector(".cpm span");
const btn = document.querySelector("button");

//set value
let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;

function loadParagraph() {
    const paragraph = [
        "Avoid daydreaming about the years to come.",
        "You are the most important person in your whole life.",
        "Always be true to who you are, and ignore what other people have to say about you.",
        "Always be true to who you are, and ignore what other people have to say about you.",
        "Only demonstrate your strength when it’s really required."
    ];

    const randomIndex = Math.floor(Math.random() * paragraph.length);
    typingText.innerHTML = "";// Clears any previous paragraph from the display area
    for (const char of paragraph[randomIndex]) {//This loop iterates through every single character of the chosen paragraph.
        console.log(char);
        typingText.innerHTML += `<span>${char}</span>`;//This is a key part. It wraps each character in its own <span>` element. This allows each character to be styled individually (e.g., colored green or red).
    }
    typingText.querySelectorAll("span")[0].classList.add("active");//After creating all the <span>s, it selects the very first one and adds the active class to it
    document.addEventListener("keydown", () => input.focus());
    typingText.addEventListener("click", () => {
        input.focus();
    });//These two event listeners provide a good user experience. They ensure that whenever the user presses any key or clicks on the paragraph, the hidden input field is focused, allowing them to start typing immediately without having to click a specific box.
}

//Handle user input
function initTyping() {
    //charAt() is a built-in JavaScript string method. Its purpose is to retrieve a single character from a string at a specific position (or "index")
    const char = typingText.querySelectorAll("span");
    const typedChar = input.value.charAt(charIndex);// Gets the character from the input field that corresponds to the current position (charIndex) we are checking
    if (charIndex < char.length && timeLeft > 0) {//This check ensures the code only runs if there are characters left to type and time hasn't run out.
        if (!isTyping) {//Checks if this is the first keypress of the test
            timer = setInterval(initTime, 1000);// If it's the first keypress, it starts a timer that calls the initTime function every 1000ms (1 second)
            isTyping = true;//Sets the flag to true so the timer isn't started again on subsequent keypresses.
        }

        if (char[charIndex].innerText === typedChar) {// Compares the expected character with the typed character.
            char[charIndex].classList.add("correct");// If they match, the correct (green) class is added.
            console.log("correct");
        } else {//If they don't match, the mistake count is increased, and the incorrect (red) class is added
            mistake++;
            char[charIndex].classList.add("incorrect");
            console.log("incorrect");
        }
        charIndex++;//The index is incremented to move to the next character.
        char[charIndex].classList.add("active");//The active class is added to the next character to move the visual cursor forward. 

        mistakes.innerText = mistake;//Updates the mistake count on the screen
        cpm.innerText = charIndex - mistake;//Updates the "Characters Per Minute" display. This is a running total of correct characters,
    } else {// If the test is over (time is up or paragraph is finished), the timer is stopped and the input field is cleared
        clearInterval(timer);
        input.value = "";
    }
}

function initTime() {
    if (timeLeft > 0) {
        timeLeft--;
        time.innerText = timeLeft;
        let wpmVal = Math.round(//formula to calculate wpm
            ((charIndex - mistake) / 5 / (maxTime - timeLeft)) * 60
        );
        wpm.innerText = wpmVal;
    } else {
        clearInterval(timer);// If time runs out, it stops the timer
    }
}

function reset() {
    loadParagraph();// Loads a new paragraph
    clearInterval(timer);//Stops any currently running timer.
    timeLeft = maxTime;
    time.innerText = timeLeft;
    input.value = "";
    charIndex = 0;
    mistake = 0;
    isTyping = false;
    wpm.innerText = 0;
    cpm.innerText = 0;
    mistakes.innerText = 0;
}

input.addEventListener("input", initTyping);//This is the main event listener. Every time the user types in the input field (the "input" event), the initTyping function is called
btn.addEventListener("click", reset);
loadParagraph();// This is called once when the script first runs to set up the initial paragraph for the user to type.