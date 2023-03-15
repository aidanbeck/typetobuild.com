// you.js
// handles player information
// currently this is just their coordinates
// eventually it will be username, inventory, stats, etc

var YOU = {
    
    x:0,
    y:0,
    z:0,
    
    target: {
        x: 0,
        y: 0,
        z: 0
    },
    
    
    move: function (x,y) {

        x = Math.floor(YOU.x / 8);
        y = Math.floor(YOU.y / 8);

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
    console.log("socket222");
    
}, 1000);