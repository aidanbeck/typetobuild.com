import Theatre from './Theatre.js';
import ObliqueCamera from './ObliqueCamera.js';
import VoxelCursor from './VoxelCursor.js';

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 600, 600);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.canvas.style.backgroundColor = "#f8f9fa";
theatre.ctx.imageSmoothingEnabled = false; //prevent image blurring
theatre.redraw = render;

// State
const camera = new ObliqueCamera();
const cursor = new VoxelCursor();
const mouse = { 
    isDown: false,
    button: -1,
    zoom: 1,
    x: 0,
    y: 0
};
const tiles = [
    {x: 0, y: 0, z: 0, symbol: 'o'},
    {x: 100, y: 100, z: 0, symbol: 'M'},
    {x: -100, y: -100, z: 0, symbol: ','},
    {x: 100, y: -100, z: 0, symbol: '|'},
    {x: -100, y: 100, z: 0, symbol: '+'},
    {x: 0, y: 0, z: 200, symbol: '&'},
    {x: 100, y: 100, z: 200, symbol: 't'},
    {x: -100, y: -100, z: 200, symbol: '/'},
    {x: 100, y: -100, z: 200, symbol: '_'},
    {x: -100, y: 100, z: 200, symbol: '#'},
];

// Interaction
theatre.addEventListener("pointerdown", () => {
    let {x, y} = theatre.getEventCoordinates(event);
    mouse.isDown = true;
    mouse.button = event.button;
    mouse.x = x;
    mouse.y = y;
});
theatre.addEventListener("pointermove", () => {

    if (!mouse.isDown) { return; }
    const {x, y} = theatre.getEventCoordinates(event);
    const offsetX = mouse.x - x;
    const offsetY = mouse.y - y;

    if (mouse.button == 0) { // Move Camera Position
        const radians = (Math.PI / 180) * camera.yaw;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);
        camera.x += cos * offsetX - sin * offsetY;
        camera.y += cos * offsetY + sin * offsetX;
    } else { // Change Camera Angle
        camera.yaw -= mouse.x - x;
        camera.pitch += mouse.y - y;
    }

    if (camera.pitch < 0) { camera.pitch = 0; }
    if (camera.pitch > 360) { camera.pitch = 360; }

    mouse.x = x;
    mouse.y = y;

    // interactive height test
    //tiles.push({x: camera.x, y: camera.y, z: tiles.length % 10 * 20, symbol: tiles.length % 10});
    let angle = camera.yaw % 360;
    while (angle < 0) { angle += 360 }
    if (angle < 45 || angle > 315) {
        cursor.typingDirection = { x: 1, y: 0 };
    }
    else if (angle < 135 && angle > 45) {
        cursor.typingDirection = { x: 0, y: 1 };
    }
    else if (angle < 225 && angle > 135) {
        cursor.typingDirection = { x: -1, y: 0 };
    }
    else if (angle < 315 && angle > 225) {
        cursor.typingDirection = { x: 0, y: -1 };
    }
     
    render();
});
theatre.addEventListener("pointerup", () => { mouse.isDown = false; });
theatre.addEventListener("contextmenu", () => { event.preventDefault(); }); //prevent default right click menu
document.addEventListener('keydown', () => {
    
    event.preventDefault();
    const key = event.key;

    if (key == "ArrowUp") { cursor.moveVertical(10); cursor.selectCurrent(); }
    else if (key == "ArrowDown") { cursor.moveVertical(-10); cursor.selectCurrent(); }
    else if (key == "ArrowLeft") { cursor.moveHorizontal(-10); cursor.selectCurrent(); }
    else if (key == "ArrowRight") { cursor.moveHorizontal(10); cursor.selectCurrent(); }
    else if (key == "PageUp") { cursor.moveDepth(10); cursor.selectCurrent(); }
    else if (key == "PageDown") { cursor.moveDepth(-10); cursor.selectCurrent(); }

    else if (key == "Backspace") { cursor.moveHorizontal(-10); }
    else if (key == "Delete") { cursor.moveHorizontal(10); }

    else if (key == "Enter") { cursor.newLine(10); }

    else if (key == "Tab") { cursor.onVerticalPlane = !cursor.onVerticalPlane }

    else if (key == "Escape") { cursor.select(Math.floor(camera.x), Math.floor(camera.y), Math.floor(camera.z)); }
   
    else if (key.length == 1) {
        tiles.push({
            x: cursor.x,
            y: cursor.y,
            z: cursor.z,
            symbol: key
        });
        cursor.moveHorizontal(10);
    }

    render();
});

function render() {

    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
    ctx.font = '16px Cascadia Code';

    // Draw Cursor 
    const [cursorX, cursorY] = camera.getProjectedPoint(cursor.x, cursor.y, cursor.z);
    ctx.fillText("░", cursorX-ctx.measureText("░").width / 2, cursorY); // render origin

    for (const tile of tiles) {

        const [x, y] = camera.getProjectedPoint(tile.x, tile.y, tile.z);
        const widthOffset = ctx.measureText(tile.symbol).width / 2;

        ctx.fillText(
            tile.symbol,
            x - widthOffset, 
            y
        );
    }
}
