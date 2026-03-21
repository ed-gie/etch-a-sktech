const container = document.querySelector(".container");
const btn = document.querySelector("button");

// Loop that creates 16 x 16 grid of squares
for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
        const div = document.createElement("div");
        container.appendChild(div);
        div.classList.add("box");
    }
}

// each box changes colour when mouse hovers over
container.addEventListener("mouseover", function(event) {
    let target = event.target;
    target.style.backgroundColor = "black";
})

btn.addEventListener("click", function() {
    const num = prompt("Select number of quares per side of the grid");

    if (num < 0 || num > 100) {
        alert("Please enter a number between 1-100");
    }
    else {
        container.innerHTML = "";
        // Loop that creates grid of squares
        for (let i = 0; i < num; i++) {
            for (let j = 0; j < num; j++) {
        const div = document.createElement("div");
        container.appendChild(div);

        div.classList.add("box");

        div.style.width = `${960 / num}px`;
        div.style.height = `${960 / num}px`;
        
            }
        }
    }
})