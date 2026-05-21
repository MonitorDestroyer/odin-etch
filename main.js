const resetBtn = document.querySelector("#reset");

const contentDiv = document.querySelector("#content");
const GRID_SIZE = 512;

const BORDER_STYLE = "1px solid black";

const changeColor = e => {
    e.target.style.backgroundColor = "black";
};

const resetGrid = e => {
    const input = prompt("Please enter how many boxes are each side(max 100)");

    const width = Number.parseInt(input);
    
    if(Number.isInteger(width) && width <= 100) {
        while(contentDiv.firstChild) {
            contentDiv.removeChild(contentDiv.lastChild);
        }

        const boxSize = GRID_SIZE / width;

        for(let i = 0; i < width; i++) {
            const row = document.createElement("div");

            row.classList.add("row");

            for(let j = 0; j < width; j++) {
                const col = document.createElement("div");

                col.classList.add("col");
                col.style.width = boxSize + "px";
                col.style.height = boxSize + "px";
                col.style.borderBottom = BORDER_STYLE;
                col.style.borderRight = BORDER_STYLE;

                if(i == 0) col.style.borderTop = BORDER_STYLE;
                if(j == 0) col.style.borderLeft = BORDER_STYLE;

                col.addEventListener("mouseenter", changeColor);

                row.appendChild(col);
            }

            contentDiv.appendChild(row);
        }
    } else {
        console.log("Width supplied is not an Integer!");
        alert("Width supplied is not an Integer!");
    }
};

resetGrid();

resetBtn.addEventListener("click", resetGrid);