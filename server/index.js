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
const worldTiles = JSON.parse(database).world;

// Parse the JSON data into a JavaScript object
setInterval(() => {

    // Convert the object to a JSON string
    const jsonData = JSON.stringify({ world: worldTiles });

    // Write the JSON string to data.json
    fs.writeFileSync('db.json', jsonData);
  
}, 1000*60*10);


io.on('connection', (socket) => { //listen to connection

    console.log(socket.id + ' connected');
    socket.emit('worldDownload', worldTiles);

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
        var charIsValid = (typeof tile.char === 'string' && tile.char.length === 1);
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

            worldTiles[worldTiles.length] = sanitizedTile;
            io.emit('tileDownload', sanitizedTile);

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