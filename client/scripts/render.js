// render.js
// handles rendering of all sorts
// also handles rotation, distance, and box code

const RENDER = {    
    
    //perspective vars
    tileRes: 6,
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

    originPosition: {
        x: 2, // 2 means centered
        y: 2, // 1.5 lowers it down a bit
    },
    
    //optimization
    override: false,
    essentialFrame: true,
    frameCounter: 0,
    previousTilt: 1,
    previousRotation: 0,

    debugCount: 0,
    
    //main
    main: function() {
        
        if (RENDER.optimized()) {

            //* commented out because this is SUPER bad performance
            //TILES.sortByDistance(TILES.array);
            
            RENDER.setFont();
            RENDER.setupFrame();
            RENDER.tiltPerspective();
            
            
            RENDER.chunks();
            RENDER.selected();

            DEBUG.drawScreen();
            
            
            TUTORIAL.main();
        }

        //!!!requestAnimationFrame(RENDER.main);
        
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
        RENDER.previousTilt = RENDER.tilt;
        RENDER.previousRotation = RENDER.rotation;

        worldCanvas.height = window.innerHeight;
        worldCanvas.width = window.innerHeight; //* set to square for GhostGame
        
        context.clearRect(0, 0, worldCanvas.width, worldCanvas.height);

        context.fillStyle = "rgb(200,200,200)";
        context.fillRect(0, 0, worldCanvas.width, worldCanvas.height);
       
        //!!!optomized? I think so, but not sure
        context.imageSmoothingEnabled = false;
        context.font = RENDER.fontPx + "px Courier New";
    },
    
    //this function makes tilting smooth, //!!! may not be optimized.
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

    //gets the angle of a line between two points
    getLineAngle: function(point1,point2) {

        var dy = point2.y - point1.y;
        var dx = point2.x - point1.x;
        var theta = Math.atan2(dy, dx); // range (-PI, PI]
        theta *= 180 / Math.PI; // rads to degs, range (-180, 180]
        //if (theta < 0) theta = 360 + theta; // range [0, 360)
        return theta; //!!! it's 0 to 180 and -0 to -180. Should I make it 360 instead?

    },
    
    //returns the 2d XY of 3d coordinates
    screenPosition: function (x,y,z) {
        
        x -= YOU.view.x;
        y -= YOU.view.y;

        //change tile dimensions
        x *= RENDER.tileScale.x;
        y *= RENDER.tileScale.y;
        z *= RENDER.tileScale.z;
        
        const trueCenter = 0;//.5; //0.5 to truly center everything. // !!! update wtf does this mean?

        const rotated = RENDER.rotate(0,0,x-trueCenter,y-trueCenter,RENDER.rotation);

        const correctedOrigin = {

            x: 0, //worldCanvas.width / RENDER.originPosition.x,
            y: 0//worldCanvas.height / RENDER.originPosition.y
        
        }
        
        const screenX = correctedOrigin.x + (rotated.x * RENDER.fontPx);
        const screenY = correctedOrigin.y + (-rotated.y / (RENDER.renderTilt) - z-trueCenter) * RENDER.fontPx;
    
        //* this code can give a curvature effect, I commented it out. the earth is flat B)
        //screenY += 0.005 * Math.pow(distanceFromCenter, RENDER.curve); //what is 0.005?
        
        return {x:screenX,y:screenY};
        
    },
    
    //gets distance between 2 points
    distance: function (point1, point2) {

      const distanceX = point1.x - point2.x;
      const distanceY = point1.y - point2.y;

      return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
    },

    isWithinRenderDistance: function (tile) {
        return Math.abs(tile.x-YOU.view.x) < RENDER.viewDistance && Math.abs(tile.y-YOU.view.y) < RENDER.viewDistance;
    },

    isOutlier: function (tile) {

        if (RENDER.highlighterMode) {

            const horizontalOutlier = CURSOR.plane.mode == "horizontal" && tile.z != CURSOR.select.z;
            const xOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "x" && tile.x != CURSOR.select.x;
            const yOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "y" && tile.y != CURSOR.select.y;
            
            return horizontalOutlier || xOutlier || yOutlier;

        }

    },

    //render a single character
    character: function (tile, i) {
        
        context.fillStyle = "black"; //!!!tile.color;

        let canvasCoordinate = RENDER.screenPosition(tile.x+0.5,tile.y+0.5,tile.z);
        const half = context.measureText(tile.char).width / 2;
        canvasCoordinate.x -= half;

        if ( RENDER.isOutlier(tile) ) {
            context.fillStyle = '#e6e6e6';
        }

        context.fillText(
            tile.char,
            canvasCoordinate.x,
            canvasCoordinate.y
        );
        
    },

    plusDegrees: 0,
    plusHeight: 0,
    //render a single image
    image: function (tile, i) {

        const size = (RENDER.fontPx * 0.6); //0.6 is about equal to the cursor box

        let canvasCoordinate = RENDER.screenPosition(tile.x,tile.y,tile.z);
        //const half = size * tile.w / 2;
        //canvasCoordinate.x -= half;
        //canvasCoordinate.y -= size;

        if ( RENDER.isOutlier(tile) ) {
            context.globalAlpha = 0.5;
        }

        const image = document.getElementById(tile.char);

        
        //if tile is an entity tile
        let distanceHeight = 1;
        let degrees = 0;
        if (tile.type == "entity") {
            //distanceHeight = RENDER.distance({x:0,y:0},tile) / 3;
            degrees = 90 + RENDER.getLineAngle({x:0,y:0},canvasCoordinate);
        }



        //save canvas data
        context.save();
        
        //translate to canvas origin
        context.translate(
            (worldCanvas.width/2),
            (worldCanvas.height/2)
        );

        //translate to the canvas coordinate
        context.translate(
            canvasCoordinate.x,
            canvasCoordinate.y
        );

        //CREATE SPEECH BUBBLE
        let fsize = 20 + tile.quoteCooldown/2;
        context.font = fsize + "px Arial";
        context.fillStyle = tile.color;
        const half = context.measureText(tile.quote).width / 2;

        let speechX = canvasCoordinate.x/2-half;

        //!!! this doesn't work, the idea is to keep the text inside the visible space
        if (speechX < 0-worldCanvas.width/2) {
            speechX = 0;
        }

        tile.quoteCooldown -= 1;
        if (tile.quoteCooldown > 0) {
            
            context.fillText(
                tile.quote,
                speechX,
                canvasCoordinate.y
            )
            
            tile.quoteCooldown -= 1;
        }

        
        //rotate the screen
        context.rotate((degrees)*Math.PI/180);
        


        //undo translation
        context.translate(
            -canvasCoordinate.x,
            -canvasCoordinate.y
        );
        

        //draw depth image
        context.drawImage(
            image,
            Math.round(canvasCoordinate.x - Math.round((size * tile.w))/2),
            Math.round(canvasCoordinate.y - 2 - Math.round(size * tile.h * distanceHeight)), //!!! comment better explanation for these
            Math.round(size * tile.w),//width
            Math.round(size * tile.h * distanceHeight),//height
        );

        //draw image
        context.drawImage(
            image,
            Math.round(canvasCoordinate.x - Math.round((size * tile.w))/2),
            Math.round(canvasCoordinate.y - Math.round(size * tile.h * distanceHeight)), //!!! comment better explanation for these
            Math.round(size * tile.w),//width
            Math.round(size * tile.h * distanceHeight),//height
        );

        //restore canvas data
        context.restore();
        
    },
    
    chunks: function() {
        for (let i in YOU.loadedChunks) {

            RENDER.objects(TILES.chunks[YOU.loadedChunks[i]]);

        }
    },

    //all objects
    objects: function (array) { //!!! should it really be "array"?
        
        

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

            if ( !RENDER.isWithinRenderDistance(tile) ) {
                //tile is NOT within render distance
            }
            
            else if (tile.char == "box") {
                context.strokeStyle = "black";//!!!tile.color;
                //!!!RENDER.box(tile.x-YOU.view.x,tile.y-YOU.view.y,tile.z,1,1,1);
            }
            
            else if (tile.char.length > 1 && tile.char != "Loading Tiles...") { //!!! should be better way of detecting this
                RENDER.image(trueTile,i);
            } 
            
            else {
                RENDER.character(trueTile,i);
            }
        }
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

    generateCharModel: function(x,y,z,char) { //!!! unfinished

        const underscoreNorthSouth = {
            start: 0,
            end: 0,
        }

    },
    
    generateBox: function (x,y,z,length,width,height,type) { //!!! could use comments or refactoring
        
        length = 1.5;
        width = 1.5;
        height = 0;

        const halfWidth = width / 2;


        if (type == "door" || type == "Door") {
            //multiply
            x *= 1.8;
            y *= 1.8;

        }

        if (type == "bg") {
            //multiply
            x *= 1.8;
            y *= 1.8*20;

        }
        
        //set origin
        x+=4.6;
        y-=5.3;

        const points = {
            
            top: {
                front: {
                    left: {x:x-halfWidth,y:y-halfWidth,z:z},
                    right: {x:x+width,y:y-halfWidth,z:z}
                },
                back : {
                    left: {x:x-halfWidth,y:y+length,z:z},
                    right: {x:x+width,y:y+length,z:z}
                }
            },
            
            bottom: {
                front: {
                    left: {x:x-halfWidth,y:y-halfWidth,z:z+height},
                    right: {x:x+width,y:y-halfWidth,z:z+height}
                },
                back : {
                    left: {x:x-halfWidth,y:y+length,z:z+height},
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
    
    box: function (x,y,z,length,width,height,type) { //!!! should this use screenPosition?
        
        const faces = RENDER.generateBox(x,y,z,length,width,height,type).faces;
        
        for (let a = 0; a < faces.length; a++) {
            for (let j = 0; j < faces[a].length; j++) {
                faces[a][j] = RENDER.screenPosition(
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
        
        context.strokeStyle = "#bfbfbf";

        //* disabled for Ghost Game
        //RENDER.box(YOU.view.x-(15*4),YOU.view.y-(15*4),0,2*(15*4),2*(15*4),0); //box
        //RENDER.box(YOU.view.x,YOU.view.y+(15*4)-2,0,4,0,0); //notch

        context.strokeStyle = "white";//!!!CURSOR.select.color;
        context.lineWidth = 4;

        let type = CURSOR.select.char;
        
        //* disabled for Ghost Game
        //3d cursor
        if (CURSOR.plane.mode == "horizontal") {
            RENDER.box(CURSOR.select.x,CURSOR.select.y,CURSOR.select.z,1,1,0.5,type);
        }
        else if (CURSOR.plane.facing[1] == "y") {
            RENDER.box(CURSOR.select.x,CURSOR.select.y+0.25,CURSOR.select.z,0.5,1,1,type);
        } else {
            RENDER.box(CURSOR.select.x+0.25,CURSOR.select.y,CURSOR.select.z,1,0.5,1,type);
        }
        //RENDER.box(CURSOR.select.x+0.5,CURSOR.select.y+0.5,CURSOR.select.z,0,0,-CURSOR.select.z); //kinda hacky cursor line, too thick

        
        if (typeof CURSOR.radiusTiles[0] !== 'undefined') {
            RENDER.drawShape(CURSOR.radiusTiles[CURSOR.radiusTiles.length-1].face);
        }
        
    },
    
}