const container = document.querySelector(".container");
const btn = document.querySelector("button");

// Loop that creates 16 x 16 grid of squares
for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
        const div = document.createElement("div");
        container.appendChild(div);
        div.dataset.count = 0;
        div.classList.add("box");
    }
}

// each box changes colour when mouse hovers over
container.addEventListener("mouseover", function(event) {
    let target = event.target;

    if (Number(target.dataset.count) === 0) {
        target.dataset.r = Math.floor(Math.random() * (256));
        target.dataset.g = Math.floor(Math.random() * (256));
        target.dataset.b = Math.floor(Math.random() * (256));

        // changes hovered square to a random color
        target.style.backgroundColor = `rgb(${target.dataset.r}, ${target.dataset.g}, ${target.dataset.b})`;
    }
    else {
        // darkens the color of each square by 10% after each hover
        target.style.backgroundColor = `rgb(${(target.dataset.r) * (1 - target.dataset.count * 0.1)},
                                            ${(target.dataset.g) * (1 - target.dataset.count * 0.1)}
                                            ${(target.dataset.b) * (1 - target.dataset.count * 0.1)})`;
    }
    target.dataset.count++;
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
                div.dataset.count = 0;

                div.classList.add("box");

                div.style.width = `${960 / num}px`;
                div.style.height = `${960 / num}px`;
        
            }
        }
    }
})