
// for DOM events that are separated from the HTML but only have one "onclick" property
const btn = document.querySelector("#firstButton");

btn.onclick = () => alert("Hello Method 1!");

    // OR use a named function (for use in multiple places)
    function alertFunction1() {
        alert("Hello Method 1!");
    }

    btn.onclick = alertFunction1;

// for DOM events that allow multiple event listeners 
const button = document.querySelector("#secondButton");

button.addEventListener("click", () => {
    alert("Hello Event Listener!");
});

    // OR use a named function (for use in multiple places)
    function alertFunction2() {
        alert("Hello Event Listener!");
    }

    button.addEventListener("click", alertFunction2);

// Event Objects
button.addEventListener("click", function(event) {
  console.log(event.target);
  event.target.style.background = "yellow";
});

    // prevent default behaviour (on HTML) of an event 
    ///event.preventDefault();

    // stop the flow of an event through DOM tree - 
    // stops from propagating to parent elements
    ///event.stopPropagation();

// attaching listeners to multiple elements (creates a NodeList)
const buttonGroup = document.querySelectorAll("button");

buttonGroup.forEach((button) => {
    button.addEventListener("click", () => {
        alert(button.id);
    });
});

// Mouse Event 
const wizard = document.querySelector("#wizard");
    
wizard.addEventListener("mouseup", (event) => {
    let message = document.querySelector("#message");
    event.target.style.border = "2px solid red";
    switch (event.button) {
        case 0:
            message.textContent = "Fireball summoned!!";
            break;
        case 2:
            message.textContent = "Frostbite unleashed!!";
            break;
        default:
            message.textContent = `Unknown mouse button code: ${event.button}`;
    }
});
    // prevent right-mouse's default context menu
wizard.addEventListener("contextmenu", (event) => {
    event.preventDefault();
});

// KEYBOARD EVENT
const textBox = document.getElementById("textBox");
textBox.addEventListener("keydown", (event) => {
    alert(`key=${event.key}, code=${event.code}`);
});

// EVENT DELEGATION
// - add single event handler to parent element which applies to child elements
let menu = document.querySelector("#menu");

menu.addEventListener("click", (event) => {
    switch(event.target.id) {
        case "home":
            alert("The home item was clicked");
            break;
        case "dashboard":
            alert("The dashboard item was clicked");
            break;
        case "report":
            alert("The report item was clicked");
            break;
    }
});

// CREATE AND DISPATCH EVENTS
// - to generate an element from code, not from user action 
// - ASK CHATGPT about explaining the purpose of this! 

    let step1 = document.getElementById("step1");
    let step2 = document.getElementById("step2");

    // Step 1 behavior
    step1.addEventListener("click", () => {
        console.log("Step 1 complete ✅");

        // after finishing Step 1, automatically trigger Step 2
        let clickEvent = new Event("click", {bubbles: true});
            step2.dispatchEvent(clickEvent);
        });

    // Step 2 behavior
    step2.addEventListener("click", () => {
        console.log("Step 2 complete ✅");
    });

    // true if event occurs from user action; false if from code 
    console.log(clickEvent.isTrusted);


// CREATE CUSTOM EVENT
// - allows one code to run after another completes
// - can place event listeners in a separate script file and
//   have multiple listeners for the same custom event

    // learn how to do!!

