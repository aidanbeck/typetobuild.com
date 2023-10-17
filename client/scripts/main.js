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

    if (MOUSE.leftClickDown) {
        YOU.view.x = YOU.target.x + YOU.coords.x;
        YOU.view.y = YOU.target.y + YOU.coords.y;
    }
    
    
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
    let distanceFromPlayer = RENDER.distance({x:0,y:0}, YOU.target);
    //move YOU.coords x units towards YOU.view
    if (distanceFromPlayer != 0) {


        let ratio = distanceFromPlayer / 1000;

        let moveX = (YOU.target.x) * ratio;
        let moveY = (YOU.target.y) * ratio;

        YOU.coords.x += moveX;
        YOU.coords.y += moveY;
        
        //if not holding down left click AND max circle would surround point AND speed is near stop, circle can regain
        let regenWhenCloseEnough = /*!MOUSE.leftClickDown &&*/ distanceFromPlayer < 100/6 && Math.abs(Math.hypot(moveX, moveY)) < 0.1; //100 = max stamina. Equation is like, speed or smth

        if (distanceFromPlayer > YOU.stamina/6 && !regenWhenCloseEnough) {
            YOU.stamina -= (Math.abs(Math.hypot(moveX, moveY)))/2;
        } else {
            YOU.stamina += 0.5;
        }

        
        
        
        if (YOU.stamina > 100) {
            YOU.stamina = 100;
        }
        if (YOU.stamina < 0) {
            YOU.stamina = 0;
        }

        if (!MOUSE.leftClickDown) {
            YOU.target.x -= moveX;
            YOU.target.y -= moveY;
        }

        MOUSE.mouseMove(MOUSE.lastMouseMove);

        //stairs & gravity
        let checkTileCoord = {
            x: Math.round(YOU.coords.x),
            y: Math.round(YOU.coords.y),
            z: YOU.coords.z
        }
        let checkTile = TILES.getTile(checkTileCoord.x, checkTileCoord.y, checkTileCoord.z);
        if (checkTile != undefined) {
            YOU.coords.z += 1;
        } else if (YOU.coords.z > 0) {

            checkTileCoord.z -= 1;
            checkTile = TILES.getTile(checkTileCoord.x, checkTileCoord.y, checkTileCoord.z);
            if (checkTile == undefined) {
                YOU.coords.z -= 1;
            }
        }





        RENDER.update();
    }
}
setInterval(tickUpdate, 10);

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