// main.js
// runs the main functions of other javascript files
// also sets up canvas variables
// also runs server raindrop code

//CANVAS SETUP (should all of this be moved to render.js?)
const worldCanvas = document.getElementById("worldCanvas");
worldCanvas.height = window.innerHeight;
worldCanvas.width = window.innerWidth; //window.innerHeight / 3 * 4; //4:3
worldCanvas.style.backgroundColor = "#f8f9fa";
worldCanvas.addEventListener("contextmenu", function(event) { event.preventDefault(); }); //prevent right click menu

document.body.style.cursor = "&";

const context = worldCanvas.getContext("2d");
context.lineWidth = 1;
context.lineCap = 'round';

//run once
EVENT.main();

//INTERVAL (50 milliseconds)
setInterval(function() {
    
    //CLIENT
    MOUSE.main();
    CURSOR.main();
    DEBUG.main();
    RENDER.main();
    
    YOU.move(YOU.target.x,YOU.target.y);
    
    
}, 50);

RENDER.update();