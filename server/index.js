const { readFile, readFileSync } = require("fs").promises; 




const express = require('express');
const app = express();
const http = require('http').createServer(app);

app.use(express.static('../client'));
app.get("/", async (request, response) => {

  const html = await readFile("../client/index.html", "utf8");
  response.send(html);

});

const io = require('socket.io')(http, {
    cors: { origin: "*"}
});


const fs = require('fs');


// Read the data from the file
const database = fs.readFileSync('db.json');
const worldTiles = JSON.parse(database).world; //eventually read worldChunks from file

//CHUNKS
worldChunks = {
    '0,0': [
        // {char: 'box', color: 'rgb(100, 0, 100)', x: 0, y: 0, z:0},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 0},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 1},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 2},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 3},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 4},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 5},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 6},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 7},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 8},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 9},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 10},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 11},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 12},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 13},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 14},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 15},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 16},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 17},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 18},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 19},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 20},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 21},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 22},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 23},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 24},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 25},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 26},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 27},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 28},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 29},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 30},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 31},
        // {char: '▋', color: 'rgb(0, 0, 0)', x: 0, y: 0, z: 32}
    ]
},

chunkSize = 8;

function doesChunkExist(x,y) {

    const chunkId = x + "," + y;

    if (worldChunks[chunkId]) {
        return true;
      } else {
        worldChunks[chunkId] = {}; //create chunk there
      }

}

function addTile(tile) {

    const chunkX = Math.floor(tile.x / chunkSize);
    const chunkY = Math.floor(tile.y / chunkSize);
    const chunkId = chunkX + "," + chunkY;
    doesChunkExist(chunkX,chunkY);

    const tileId = tile.x + "," + tile.y + "," + tile.z;

    worldChunks[chunkId][tileId] = tile;

    io.emit('tileDownload', tile); //eventually just send to people who are loading that chunk

}

function removeTile(tile) {

    const chunkX = Math.floor(tile.x / chunkSize);
    const chunkY = Math.floor(tile.y / chunkSize);
    const chunkId = chunkX + "," + chunkY;
    doesChunkExist(chunkX,chunkY);

    const tileId = tile.x + "," + tile.y + "," + tile.z;

    if (worldChunks[chunkId][tileId]) {
        delete worldChunks[chunkId][tileId];
        const data = {
            chunkId: chunkId,
            tileId: tileId
        };
        io.emit('deletionDownload', data); //eventually just send to people who are loading that chunk
    }

}

// Parse the JSON data into a JavaScript object
setInterval(() => {

    // Convert the object to a JSON string
    const jsonData = JSON.stringify({ world: worldChunks });

    // Write the JSON string to data.json
    fs.writeFileSync('db.json', jsonData);
  
}, 1000*60*10);


io.on('connection', (socket) => { //listen to connection

    console.log(socket.id + ' connected');
    socket.emit('worldDownload', worldChunks);

    //eventually should this be in a player object? should it be tied to an account, and the token is given to the client as a cookie?
    socket.data.tilesPlacedRecently = 0;
    socket.data.coords = {x:0, y:0};

    setInterval(() => {
        socket.data.tilesPlacedRecently = 0;

        io.emit('data update', socket.data.tilesPlacedRecently);
      
    }, 1000);

    socket.on('moveUpload', (coords) => {



        const vector = distance(coords, socket.data.coords);
        if (vector > 500) {
            
            //temporary code, push 500 towards the intended goal.
            let unitX = (socket.data.coords.x - coords.x) / vector;
            let unitY = (socket.data.coords.y - coords.y) / vector;
            let displacementX = unitX * 500;
            let displacementY = unitY * 500;
            socket.data.coords.x = coords.x + displacementX;
            socket.data.coords.y = coords.y + displacementY;

            socket.emit('rubberBand', socket.data.coords);
        } else {
            socket.data.coords = coords;
        }

    });

    socket.on('tileUpload', (tile) => {

        socket.data.tilesPlacedRecently += 1;
        
        var isSpamming = (socket.data.tilesPlacedRecently > 32);

        //socket.emit("tileUpload", {char:char,color:color,x:x,y:y,z:z});
        var charIsValid = (typeof tile.char === 'string' && (tile.char.length === 1 || tile.char == "remove"));
        var xIsValid = (typeof tile.x === 'number'); //todo: check if in bounds
        var yIsValid = (typeof tile.y === 'number'); //todo: check if in bounds
        var zIsValid = (typeof tile.z === 'number'); //todo: check if in bounds

        if (charIsValid && xIsValid && yIsValid && zIsValid && !isSpamming) {
            
            let sanitizedTile = {};

            sanitizedTile.char = tile.char;
            sanitizedTile.x = tile.x;
            sanitizedTile.y = tile.y;
            sanitizedTile.z = tile.z;
            sanitizedTile.color = {red:0,blue:0,green:0}; //temporarily black only

            if (sanitizedTile.char == "remove") {
                removeTile(sanitizedTile);
            } else {
                addTile(sanitizedTile);
            }
            

        }    
    });

});

//should be moved eventually
function distance (point1, point2) {

    var distanceX = point1.x - point2.x;
    var distanceY = point1.y - point2.y;

    return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
  }


http.listen(8080, () => console.log('listening on http://localhost:8080'));