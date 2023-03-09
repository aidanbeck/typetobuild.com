const socket = io('http://localhost:8080'); //create connection. Eventually set this to address

socket.on('worldDownload', worldTiles => {

  TILES.array = worldTiles;

});

socket.on('tileDownload', tile => {

  TILES.array[TILES.array.length] = tile;

});