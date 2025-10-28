
// create and append new elements 
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);


// create and append elements with styling
const pText = document.createElement("p");
pText.textContent = "Hey I'm red!";
pText.style.color = "red";

container.appendChild(pText);

const h3Text = document.createElement("h3");
h3Text.classList.add("text");
h3Text.textContent = "I'm a blue h3!";
h3Text.style.color = "blue";

container.appendChild(h3Text);

// create div with appended elements
const div = document.createElement("div");
div.classList.add("text");
div.setAttribute("style", "border: 1px solid black; background-color: pink;");

const h1 = document.createElement("h1");
div.appendChild(h1);
h1.textContent = "I'm in a div";

const p = document.createElement("p");
div.appendChild(p);
p.textContent = "ME TOO!";

container.appendChild(div);








