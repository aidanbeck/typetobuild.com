import Theatre from './Theatre.js';
import ObliqueCamera from './ObliqueCamera.js';

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 400, 400);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.canvas.style.backgroundColor = "#f8f9fa";
theatre.ctx.imageSmoothingEnabled = false; //prevent image blurring
theatre.redraw = render;

// State
const camera = new ObliqueCamera();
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

    render();
});
theatre.addEventListener("pointerup", () => { mouse.isDown = false; });
theatre.addEventListener("contextmenu", () => { event.preventDefault(); }); //prevent default right click menu

function render() {

    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
    ctx.fillText("&", -ctx.measureText("&").width / 2, 0); // render origin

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
