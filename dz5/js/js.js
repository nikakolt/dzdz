document.addEventListener("DOMContentLoaded", function () {
    
const coordsElement = document.getElementById('coords');

document.addEventListener('mousemove', (event) => {
const x = event.clientX;
const y = event.clientY;
coordsElement.textContent = `X: ${x}, Y: ${y}`;
});
});