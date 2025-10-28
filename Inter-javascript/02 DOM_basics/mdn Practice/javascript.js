const link = document.querySelector("a");

link.textContent = "Mozilla Developer Network";
link.href = "https://developer.mozilla.org";

// creating and placing new nodes
const sect = document.querySelector("section");

const para = document.createElement("p");
para.textContent = "We hope you enjoy the ride.";
sect.appendChild(para);

const text = document.createTextNode(
    " - the premier source for web development knowledge.",
);
const linkPara = document.querySelector("p");
linkPara.appendChild(text);

// moving and removing elements 
sect.appendChild(linkPara);  // move "p" to bottom of "section"
linkPara.remove();

// manipulating CSS styles via JS
para.classList.add("highlight");