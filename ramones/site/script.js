// This page's own script. It runs after the page has loaded (the
// <script> tag in index.html is deferred), so it can reach any element.
// const graphic = document.querySelector(".graphic");

// const columns = 8;
// const rows = 8;

// const centerX = columns / 2;
// const centerY = rows / 2;

// for (let row = 0; row < rows; row++) {
//   for (let column = 0; column < columns; column++) {
//     const x = column + 0.5;
//     const y = row + 0.5;

//     const dx = centerX - x;
//     const dy = centerY - y;

//     const angle = Math.atan2(dy, dx);

//     const cell = document.createElement("div");

//     cell.className = "cell";
//     cell.style.setProperty("--angle", `${angle}rad`);

//     graphic.appendChild(cell);
//   }
// }
