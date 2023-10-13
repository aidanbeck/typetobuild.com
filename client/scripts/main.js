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

// On a 60Hz monitor -> 60Hz/3 = 20Hz or 50ms
const RENDER_EVERY_N_TICKS = 3;
let updateTick = 0;
function mainUpdate() {
    requestAnimationFrame(mainUpdate);
    
    updateTick += 1;
    if (updateTick > RENDER_EVERY_N_TICKS) {
        updateTick = 0;
        MOUSE.main();
        CURSOR.main();
        DEBUG.main();
        RENDER.main();
        
        YOU.move(YOU.target.x,YOU.target.y);
    }
    
}
addEventListener('load', () => requestAnimationFrame(mainUpdate));

//* Client side ticks, used rn for movement. May be moved.
function tickUpdate() {
    let distanceFromPlayer = RENDER.distance(YOU.coords, YOU.view);
    //move YOU.coords x units towards YOU.view
    if (distanceFromPlayer != 0) {
        const ratio = distanceFromPlayer / 100;

        let moveX = (YOU.view.x - YOU.coords.x) * ratio;
        let moveY = (YOU.view.y - YOU.coords.y) * ratio;

        YOU.coords.x += moveX;
        YOU.coords.y += moveY;

        YOU.view.x += moveX;
        YOU.view.y += moveY;

        MOUSE.mouseMove(MOUSE.lastMouseMove);

        RENDER.update();
    }
}
setInterval(tickUpdate, 100);

//!!! this probably should not be here, but if I move it things break
var movingWindow = false;



// I really really really really want to change the name of this game to "Courier" or "Couriers" or "The Couriers".
// Think about it! It's like traveler, but implies cargo. And the game will have so many mechanics around moving items around.
// And also, it's a reference to the font it uses, Courier New! And it sounds cool!
// But I've already renamed it.
// -The Travelers Plus
// -The Travelers Live
// -The After
// -Anchored

// if i rename it again everyone will make fun of me and bully me and i'll have to change my name and move to a new city and start a new life.