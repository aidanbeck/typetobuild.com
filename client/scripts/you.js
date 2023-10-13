// you.js
// handles player information
// currently this is just their coordinates
// eventually it will be username, inventory, stats, etc

const WORLD = {
    name: "World"
};


const PLAYER = new ITEMS.class.Human(WORLD);

// const PLAYER = new ITEMS.class.Backpack(WORLD); PLAYER.name = "LightningWB";

// const BP = new ITEMS.class.Backpack(PLAYER); BP.name = "Cool Backpack";
// PLAYER.contains[0] = BP;

// const ruckSack = new ITEMS.class.Backpack(BP); ruckSack.name = "Rucksack";
// BP.contains[1] = ruckSack;

// ruckSack.contains[0] = new ITEMS.class.Toothbrush(ruckSack);



// PLAYER.contains[3] = new ITEMS.class.FileFolder(PLAYER);

const YOU = {

    holding: {},

    coords: { //where the player object is
        x:0,
        y:0,
        z:0,
    },

    view: { //the world coordinates the player is looking at
        x:0,
        y:0,
        z:0
    },

    target: { //the view offset from the player object, what changes when you look around.
        x:0,
        y:0,
        z:0
    },

    health: 100,
    stamina: 100,
    hunger: 100,

    meals: 24,
    
    loadedChunks: ["0|0"],
    
    move: function (x,y) {

        x = Math.floor(YOU.coords.x / TILES.chunkSize);
        y = Math.floor(YOU.coords.y / TILES.chunkSize);

        YOU.loadedChunks = [];

        for (let i = x-TILES.chunkRange+1; i < x+TILES.chunkRange; i++) {
            for (let j = y-TILES.chunkRange+1; j < y+TILES.chunkRange; j++) {
                YOU.loadedChunks[YOU.loadedChunks.length] = i + "," + j;
            }
        }


        if (x > 0) {
            x = "+" + x;
        }

        if (y > 0) {
            y = "+" + y;
        } 

        document.getElementById("coordinates").innerHTML = "" + x + ", " + y;
        
    },
}

setInterval(function() {
    
    socket.emit('moveUpload', {x:YOU.coords.x, y:YOU.coords.y});
    
}, 1000);