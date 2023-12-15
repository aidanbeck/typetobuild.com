const { readFile, readFileSync } = require("fs").promises; 
const path = require('path'); //needed?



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
const worldChunks = JSON.parse(database).world;

//BACKUPS

// create backups folder if it does not exist
const backupsDir = path.join(__dirname, 'backups');
if (!fs.existsSync(backupsDir)) {
  fs.mkdirSync(backupsDir);
}

setInterval(() => { //save server every 10 minutes

    // Convert the object to a JSON string
    const jsonData = JSON.stringify({ world: worldChunks });

    // Write the JSON string to data.json
    fs.writeFileSync('db.json', jsonData);
  
}, 1000*60*10);


setInterval(() => { // create backup every day
    
    createBackup('db-');
    
}, 24 * 60 * 60 * 1000);

setInterval(() => { // create backup every week
    
    createBackup('📆db-');
    
}, 7 * 24 * 60 * 60 * 1000);

  
function createBackup(type) {
    
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');

    const filePath = './backups/' + type + `${year}-${month}-${day}-${hour}h${minute}m${second}s` + '.json';
    
    const jsonData = JSON.stringify({ world: worldChunks });

    fs.writeFile(filePath, jsonData, function (err) {

        if (err) throw err;
        console.log(type + ' backup created: ' + filePath);
      
    });

}


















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

io.on('connection', (socket) => { //listen to connection

    console.log(socket.id + ' connected');
    socket.emit('worldDownload', worldChunks);

    //eventually should this be in a player object? should it be tied to an account, and the token is given to the client as a cookie?
    socket.data.tilesPlacedRecently = 0;
    socket.data.coords = {x:0, y:0};

    setInterval(() => {
        socket.data.tilesPlacedRecently = 0;
      
    }, 1000);

    socket.on('moveUpload', (coords) => {

        const vector = distance(coords, socket.data.coords);
        if (vector > 500) {
            
            //temporary code, push 500 towards the intended goal.
            // let unitX = (socket.data.coords.x - coords.x) / vector;
            // let unitY = (socket.data.coords.y - coords.y) / vector;
            // let displacementX = unitX * 500;
            // let displacementY = unitY * 500;
            // socket.data.coords.x = coords.x + displacementX;
            // socket.data.coords.y = coords.y + displacementY;

            socket.emit('rubberBand', socket.data.coords);
        } else {
            socket.data.coords = coords;
        }

    });

    socket.on('tileUpload', (tile) => {

        socket.data.tilesPlacedRecently += 1;
        
        var isSpamming = false; //(socket.data.tilesPlacedRecently > 32);

        var YOU = socket.data.coords;

        //socket.emit("tileUpload", {char:char,color:color,x:x,y:y,z:z});
        var charIsValid = true; console.log("UNSAFE TESTING MODE");
        // var charIsValid = (typeof tile.char === 'string' && (tile.char.length === 1 || tile.char == "remove" || tile.char == "box"));
         var xIsValid = (typeof tile.x === 'number' && Number.isInteger(tile.x) && Math.abs(tile.x-YOU.x) < 60+1);
         var yIsValid = (typeof tile.y === 'number' && Number.isInteger(tile.y) && Math.abs(tile.y-YOU.y) < 60+1); //+1 is to give the server and client some wiggle room
         var zIsValid = (typeof tile.z === 'number' && Number.isInteger(tile.z) && tile.z > -1 && tile.z < 64);

        //Math.abs(tile.x-YOU.x) < 60 && Math.abs(tile.y-YOU.y) < 60

        if (charIsValid && xIsValid && yIsValid && zIsValid && !isSpamming) {
            
            let sanitizedTile = {};

            sanitizedTile.char = tile.char;
            sanitizedTile.x = tile.x;
            sanitizedTile.y = tile.y;
            sanitizedTile.z = tile.z;
            sanitizedTile.color = {red:0,blue:0,green:0}; //temporarily black only

            if (tile.color = 'rgb(232,236,251)') {
                tile.color = 'rgb(255,255,255)'
            }
            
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


http.listen(80, () => console.log('listening on port 80'));


// const json = '{"noPedestrianSign":"\\uD83D\\udeb7"}'; // JSON string with surrogate pair representation of 🚷 character
// const data = JSON.parse(json, (key, value) => {
//   if (typeof value === 'string') {
//     return value.replace(/\\uD83D\\u([0-9a-f]{2})(\\uD[0-9a-f]{2})/gi, (match, p1, p2) => {
//       const high = parseInt(p1, 16);
//       const low = parseInt(p2.substr(2), 16);
//       return String.fromCharCode((high - 0xD800) * 0x400 + low - 0xDC00 + 0x10000);
//     });
//   }
//   return value;
// });

// TILES.add(data.noPedestrianSign);