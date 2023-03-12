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

    socket.data.tilesPlacedRecently = 0;

    setInterval(() => {
        socket.data.tilesPlacedRecently = 0;

        io.emit('data update', socket.data.tilesPlacedRecently);
      
    }, 1000);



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

})

http.listen(8080, () => console.log('listening on http://localhost:8080'));