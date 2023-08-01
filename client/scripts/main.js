// main.js
// sets up canvas variables
// runs interval that executes main functions of other js files

//CANVAS SETUP //!!! should all of this be moved to render.js?
const worldCanvas = document.getElementById("worldCanvas");

//!!!Should this be moved to a canvas.js instead?
function resizeWindow() { //!!!Causes flickering effect
    worldCanvas.height = window.innerHeight;
    worldCanvas.width = window.innerWidth;
};
window.addEventListener("load", resizeWindow);
window.addEventListener("resize", resizeWindow);

worldCanvas.style.backgroundColor = "#f8f9fa";

const context = worldCanvas.getContext("2d");
context.lineWidth = 1;
context.lineCap = 'round';

//INTERVAL (50 milliseconds)
setInterval(function() {
    
    //CLIENT
    MOUSE.main();
    CURSOR.main();
    DEBUG.main();
    RENDER.main();
    
    YOU.move(YOU.target.x,YOU.target.y);
    
}, 50);

//!!! this probably should not be here, but if I move it things break
var movingWindow = false;