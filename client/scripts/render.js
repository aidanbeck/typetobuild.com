// render.js
// handles rendering of all sorts
// also handles rotation, distance, and box code

const RENDER = {    
    
    //perspective vars
    tileRes: 50,
    fontPx: worldCanvas.height / 15, //30
    rotation: 0,
    tilt: 1,
    renderTilt: 1,

    viewDistance: 60,

    highlighterMode: false,

    tileScale: {
        x: 0.6,
        y: 0.6,
        z: 0.7
    },
    
    //optimization
    override: false,
    essentialFrame: true,
    frameCounter: 0,
    lastTilt: 1,
    lastRotation: 0,

    debugCount: 0,
    
    //main
    main: function() {
        
        if (RENDER.optimized()) {

            //commented out because this is SUPER bad performance
            //TILES.sortByDistance(TILES.array);
            
            RENDER.setFont();
            RENDER.setupFrame();
            RENDER.tiltPerspective();
            
            RENDER.selected();
            RENDER.chunks();
            RENDER.UI();

            DEBUG.drawScreen();
            
            
            TUTORIAL.main();
        }

        //requestAnimationFrame(RENDER.main);
        
    },
    
    //stops unneccesary frames
    optimized: function () {
        if (RENDER.essentialFrame || RENDER.override) {
            RENDER.essentialFrame = false;
            return true;
        }
    },
    
    update: function () {
        RENDER.essentialFrame = true;
    },
    
    //matches font with tile resolution
    setFont: function () {
        RENDER.fontPx = worldCanvas.height / RENDER.tileRes;
        context.font = RENDER.fontPx + "px Courier New";
    },
    
    //clears canvas and tracks changes for performance
    setupFrame: function () {
        RENDER.frameCounter++;
        RENDER.lastTilt = RENDER.tilt;
        RENDER.lastRotation = RENDER.rotation;

        worldCanvas.height = window.innerHeight;
        worldCanvas.width = window.innerWidth;
        
        context.clearRect(0, 0, worldCanvas.width, worldCanvas.height); //clear canvas
    },
    
    //this function makes tilting smooth, may not be optimized.
    tiltPerspective: function () {
        let newTilt = 1;
        let tiltAccelerate = 1;
        for (let i = 1; i < RENDER.tilt; i++) {
            newTilt += Math.pow(newTilt,tiltAccelerate)/100; //increase newTilt by itself to the power of tiltAccelerate, then divided by 100
            tiltAccelerate += 0.01;
        }
        RENDER.renderTilt = newTilt;
    },
    
    //rotates a point around an origin with an angle
    rotate: function (originX, originY, x, y, angle) {
        
        const radians = (Math.PI / 180) * angle,
        cos = Math.cos(radians),
        sin = Math.sin(radians),
        rotatedX = (cos * (x - originX)) + (sin * (y - originY)) + originX,
        rotatedY = (cos * (y - originY)) - (sin * (x - originX)) + originY;

        return {x:rotatedX, y:rotatedY};
    
    },
    
    //returns the 2d XY of 3d coordinates
    screenPos: function (x,y,z) {
        
        x -= YOU.view.x;
        y -= YOU.view.y;

        //change tile dimensions
        x *= RENDER.tileScale.x; //12/8 looks good, 1.5 feels good, should probably be variable at the top
        y *= RENDER.tileScale.y; //12/8
        z *= RENDER.tileScale.z; //12/10
        
        const trueCenter = 0.5; //0.5 to truly center everything. update wtf does this mean?
        
        const rotated = RENDER.rotate(0,0,x-trueCenter,y-trueCenter,RENDER.rotation);
        
        const rotatedX = rotated.x;
        const rotatedY = -rotated.y;

        const halfX = worldCanvas.width / 2; //set origin of the world, should probably be variable at the top
        const halfY = worldCanvas.height / 1.5; //1.5 makes it render a bit further down
        
        
        const distanceFromCenter = RENDER.distance({x:0,y:0},{x:x,y:y});

        //changes the 3d aspect ratio of all tiles, different from z? it does weird squishing, maybe I should just remove
        const tileHeight = 1; //1.5
        const tileWidth = 1; //1.5
        
        const screenX = halfX + (rotatedX * RENDER.fontPx/tileHeight);
        const screenY = halfY + (rotatedY / (RENDER.renderTilt) - z-trueCenter) * RENDER.fontPx/(tileWidth);
        
        
        //this code can give a curvature effect, I commented it out. the earth is flat B)
        //screenY += 0.005 * Math.pow(distanceFromCenter, RENDER.curve); //what is 0.005?
        
        return {x:screenX,y:screenY,s:distanceFromCenter};
        
    },
    
    //gets distance between 2 spoints
    distance: function (point1, point2) {

      const distanceX = point1.x - point2.x;
      const distanceY = point1.y - point2.y;

      return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
    },

    //render a single character
    character: function (tile, i) {
        
        context.fillStyle = "black";//tile.color;
        context.font = RENDER.fontPx + "px Courier New"; //can this be cut for optimization?

        let canvasCoordinate = RENDER.screenPos(tile.x+0.5,tile.y+0.5,tile.z);
        const half = context.measureText(tile.char).width / 2;
        canvasCoordinate.x -= half;
        
        const withinRenderDistance = Math.abs(tile.x-YOU.view.x) < RENDER.viewDistance && Math.abs(tile.y-YOU.view.y) < RENDER.viewDistance;

        const horizontalOutlier = CURSOR.plane.mode == "horizontal" && tile.z != CURSOR.select.z;
        const xOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "x" && tile.x != CURSOR.select.x;
        const yOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "y" && tile.y != CURSOR.select.y;
        const outlier = horizontalOutlier || xOutlier || yOutlier;
    
        if (RENDER.highlighterMode && outlier) {
            context.fillStyle = '#e6e6e6';
        }

        if (withinRenderDistance) {
            
            context.fillText(
                tile.char,
                canvasCoordinate.x,
                canvasCoordinate.y
            );

        }
        
    },

    //render a single image
    image: function (tile, i) {
        
        //context.fillStyle = "black";//tile.color;
        //context.font = RENDER.fontPx + "px Courier New"; //can this be cut for optimization?

        const size = RENDER.fontPx * 0.8;

        let canvasCoordinate = RENDER.screenPos(tile.x+0.5,tile.y+0.5,tile.z);
        const half = size / 2;
        canvasCoordinate.x -= half;
        canvasCoordinate.y -= size;

        const withinRenderDistance = Math.abs(tile.x-YOU.view.x) < RENDER.viewDistance && Math.abs(tile.y-YOU.view.y) < RENDER.viewDistance;

        const horizontalOutlier = CURSOR.plane.mode == "horizontal" && tile.z != CURSOR.select.z;
        const xOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "x" && tile.x != CURSOR.select.x;
        const yOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "y" && tile.y != CURSOR.select.y;
        const outlier = horizontalOutlier || xOutlier || yOutlier;
    
        if (RENDER.highlighterMode && outlier) {
            context.fillStyle = '#e6e6e6'; //there needs to be a grey out feature
        }

        const image = document.getElementById(tile.char);

        if (withinRenderDistance) {

            //context.imageSmoothingEnabled = false;
            context.drawImage(
                image,
                Math.round(canvasCoordinate.x),
                Math.round(canvasCoordinate.y),
                Math.round(size),//width
                Math.round(size),//height
            );

        }
        
    },
    
    chunks: function() {
        for (let i in YOU.loadedChunks) {

            RENDER.objects(TILES.chunks[YOU.loadedChunks[i]]);

        }
    },

    //all objects
    objects: function (array) { //should it really be "array"?
        
        

        for (let i in array) { //sort through the objects
            
            RENDER.debugCount++;

            const trueTile = array[i]; //define tile

            const tile = {
                x: YOU.view.x + trueTile.x,
                y: YOU.view.y + trueTile.y,
                z: YOU.view.z + trueTile.z,
                char: trueTile.char,
                color: trueTile.color
            }

            if (tile.char == "box") {
                context.strokeStyle = "black";//tile.color;
                //RENDER.box(tile.x-YOU.view.x,tile.y-YOU.view.y,tile.z,1,1,1);
            } else if (tile.char.length > 1 && tile.char != "Loading Tiles...") {
                RENDER.image(trueTile,i);
            } else {
                RENDER.character(trueTile,i);
            }
        }
    },
    
    UI: function () {
        
    },
    
    //draws a shape from vertices
    drawShape: function (vertices) {
        
        context.beginPath();
  
        for (let i = 0; i < vertices.length; i++) {
            const start = vertices[i];
            const end = vertices[(i + 1) % vertices.length];
            context.moveTo(start.x, start.y);
            context.lineTo(end.x, end.y);
          }
  
        context.stroke();
    },

    drawLine: function (start, end, thickness) {
        context.lineWidth = thickness;
        
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();

        context.lineWidth = 1;
    },

    generateCharModel: function(x,y,z,char) {

        const underscoreNorthSouth = {
            start: 0,
            end: 0,
        }

    },
    
    generateBox: function (x,y,z,length,width,height) {
        
        const points = {
            
            top: {
                front: {
                    left: {x:x,y:y,z:z},
                    right: {x:x+width,y:y,z:z}
                },
                back : {
                    left: {x:x,y:y+length,z:z},
                    right: {x:x+width,y:y+length,z:z}
                }
            },
            
            bottom: {
                front: {
                    left: {x:x,y:y,z:z+height},
                    right: {x:x+width,y:y,z:z+height}
                },
                back : {
                    left: {x:x,y:y+length,z:z+height},
                    right: {x:x+width,y:y+length,z:z+height}
                }
            },
            
        };
        
        const faces = [
            
            [ points.bottom.front.left, points.bottom.front.right, points.bottom.back.right, points.bottom.back.left, points.bottom.front.left ], //bottom
            [ points.top.front.left, points.top.front.right, points.top.back.right, points.top.back.left, points.top.front.left ], //top
            
            [ points.bottom.front.left, points.bottom.front.right, points.top.front.right, points.top.front.left, points.bottom.front.left ], //front
            [ points.bottom.back.left, points.bottom.back.right, points.top.back.right, points.top.back.left, points.bottom.back.left ], //back
            
            [ points.bottom.front.left, points.bottom.back.left, points.top.back.left, points.top.front.left, points.bottom.front.left ], //left
            [ points.bottom.front.right, points.bottom.back.right, points.top.back.right, points.top.front.right, points.bottom.front.right ], //right
            
        ];
        
        const box = {
            points: points,
            faces: faces
        }
        
        return box;
    },
    
    box: function (x,y,z,length,width,height) { //should this use screenpos?
        
        const faces = RENDER.generateBox(x,y,z,length,width,height).faces;
        
        for (let a = 0; a < faces.length; a++) {
            for (let j = 0; j < faces[a].length; j++) {
                faces[a][j] = RENDER.screenPos(
                    faces[a][j].x,
                    faces[a][j].y,
                    faces[a][j].z
                );
            }
            RENDER.drawShape(faces[a]);
        }
        
    },
    
    //cursor and selected plane
    selected: function() {
        
        context.strokeStyle = "#bfbfbf";//'#E8ECFB';
        RENDER.box(YOU.view.x-(15*4),YOU.view.y-(15*4),0,2*(15*4),2*(15*4),0); //box
        RENDER.box(YOU.view.x,YOU.view.y+(15*4)-2,0,4,0,0); //notch

        context.strokeStyle = "black";//CURSOR.select.color;
        
        //3d cursor
        if (CURSOR.plane.mode == "horizontal") {
            RENDER.box(CURSOR.select.x,CURSOR.select.y,CURSOR.select.z,1,1,0.5);
        }
        else if (CURSOR.plane.facing[1] == "y") {
            RENDER.box(CURSOR.select.x,CURSOR.select.y+0.25,CURSOR.select.z,0.5,1,1);
        } else {
            RENDER.box(CURSOR.select.x+0.25,CURSOR.select.y,CURSOR.select.z,1,0.5,1);
        }
        
        RENDER.box(CURSOR.select.x+0.5,CURSOR.select.y+0.5,CURSOR.select.z,0,0,-CURSOR.select.z); //kinda hacky cursor line, too thick

        
        if (typeof CURSOR.radiusTiles[0] !== 'undefined') {
            RENDER.drawShape(CURSOR.radiusTiles[CURSOR.radiusTiles.length-1].face);
        }
        

        //player
        RENDER.character(
            {
                x: YOU.coords.x,
                y: YOU.coords.y,
                z: 0,
                char: "☖"
            },0
        );

        RENDER.character(
            {
                x: YOU.coords.x,
                y: YOU.coords.y,
                z: 1,
                char: "⚇"
            },0
        );
        
    },
    
}