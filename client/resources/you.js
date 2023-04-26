// you.js
// handles player information
// currently this is just their coordinates
// eventually it will be username, inventory, stats, etc

const YOU = {
    
    x:0,
    y:0,
    z:0,

    previous: {
        x:0,
        y:0,
        z:0
    },

    health: 100,
    stamina: 100,
    hunger: 100,

    meals: 24,

    target: {
        x:0,
        y:0,
        z:0
    },
    
    loadedChunks: ["0|0"],
    
    move: function (x,y) {

        x = Math.floor(YOU.x / TILES.chunkSize);
        y = Math.floor(YOU.y / TILES.chunkSize);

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

        document.getElementById("coordinates").innerHTML = x + ", " + y;
        
    }
}

setInterval(function() {
    
    socket.emit('moveUpload', {x:YOU.x, y:YOU.y});
    
}, 1000);

//https://minecraft.fandom.com/wiki/Hunger
setInterval(function() {

    if (Math.floor(YOU.previous.x) != Math.floor(YOU.x) || Math.floor(YOU.previous.y) != Math.floor(YOU.y)) {

        const previous = {
            x: Math.floor(YOU.previous.x),
            y: Math.floor(YOU.previous.y)
        }

        const current = {
            x: Math.floor(YOU.x),
            y: Math.floor(YOU.y)
        }

        const distance = RENDER.distance(previous,current);

        YOU.stamina -= Math.floor(distance);

        if (YOU.stamina < 0) {
            YOU.stamina = 0; //this should also cancel some of the movement I think
        }

        RENDER.update();
        
    }

    //else?
    if (YOU.stamina < 100) {
        YOU.stamina += 1;
        if (YOU.hunger > 0) {
            YOU.hunger -= 0.01;
        } else if (YOU.health > 0) {
            YOU.health -= 0.05;
        } else {
            alert("You died!");
        }
        
        RENDER.update();
    }

    YOU.previous.x = YOU.x;
    YOU.previous.y = YOU.y;

    if (YOU.stamina < 1) {
        //MOUSE.mouseUp();
    }
    
}, 10);

function tempEat() {
    if (YOU.meals > 0) {
        YOU.hunger +=20;
        YOU.meals -= 1;
    }
}