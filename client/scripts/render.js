// render.js
// handles rendering, rotation, distance, and boxes/3d models

const RENDER = {
    
    //perspective vars
    tileRes: 50,
    fontPx: worldCanvas.height / 15, //* 30
    rotation: 0,
    tilt: 1, //vertical rotation. 0 is parallel to ground, 100 is straight down.

    viewDistance: 60,

    highlighterMode: false,

    tileScale: {
        x: 0.6,
        y: 0.6,
        z: 0.7
    },

    originPosition: {
        x: 2, // 2 means centered
        y: 2, //* 1.1 might be a better survival mode angle
    },
    
    //optimization
    optimizationOverride: false,
    updateFrame: false,
    frameCounter: 0,
    previousTilt: 1,
    previousRotation: 0,
    
    //main
    main: function() {
        
        if (RENDER.frameIsDifferent()) {

            //TILES.sortByDistance(TILES.array); //* commented out because this is SUPER bad performance
            RENDER.setupFrame();
            
            RENDER.allChunks();
            RENDER.selected();

            //DEBUG.drawScreen();
            
            TUTORIAL.main();
        }
        
    },
    
    //stops unneccesary frames
    frameIsDifferent: function () {
        if (RENDER.updateFrame || RENDER.optimizationOverride) {
            RENDER.updateFrame = false;
            return true;
        }
    },
    
    //tells RENDER some state has changed and a new frame is needed
    update: function () {
        RENDER.updateFrame = true;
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

        context.clearRect(0, 0, worldCanvas.width, worldCanvas.height);
        //context.imageSmoothingEnabled = false; //* if images should be pixelated, this is likely the place to do it.

    },
    
    //rotates a point around an origin with an angle
    rotatePoint: function (originX, originY, x, y, angle) {
        //!!! this could POTENTIALLY be optimized by storing values outside of the function
        const radians = (Math.PI / 180) * angle,  //!!!could store (Math.PI / 180)
        cos = Math.cos(radians),
        sin = Math.sin(radians), //!!!Could potentially even cache these as a lookup table
        rotatedX = (cos * (x - originX)) + (sin * (y - originY)) + originX, //!!!these could also be cached or combined
        rotatedY = (cos * (y - originY)) - (sin * (x - originX)) + originY;

        return {x:rotatedX, y:rotatedY};
    
    },

    //gets the angle of a line between two points //? Why is this needed again?
    getLineAngle: function(point1,point2) {

        var dy = point2.y - point1.y;
        var dx = point2.x - point1.x;
        var theta = Math.atan2(dy, dx); // range (-PI, PI]
        theta *= 180 / Math.PI; // rads to degs, range (-180, 180]
        //if (theta < 0) theta = 360 + theta; // range [0, 360)
        return theta;

    },
    
    //gets distance between 2 points
    distance: function (point1, point2) {

        const distanceX = point1.x - point2.x;
        const distanceY = point1.y - point2.y;

        return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
    },

    //detect if tile is within render distance
    isWithinRenderDistance: function (tile) {
        return Math.abs(tile.x-YOU.coords.x) < RENDER.viewDistance && Math.abs(tile.y-YOU.coords.y) < RENDER.viewDistance;
    },

    //detect outlier
    isOutlier: function (tile) {

        if (RENDER.highlighterMode) {

            const horizontalOutlier = CURSOR.plane.mode == "horizontal" && tile.z != CURSOR.select.z;
            const xOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "x" && tile.x != CURSOR.select.x;
            const yOutlier = CURSOR.plane.mode == "vertical" && CURSOR.plane.facing[1] == "y" && tile.y != CURSOR.select.y;
            
            return horizontalOutlier || xOutlier || yOutlier;

        }

    },

    //returns the 2d XY of 3d coordinates
    screenPosition: function (x,y,z) {
        
        x -= YOU.view.x; //!!!could view.x be incorporated into the feed in value?
        y -= YOU.view.y;

        const rotated = RENDER.rotatePoint(0,0,x,y,RENDER.rotation);

        //change tile dimensions
        rotated.x *= RENDER.tileScale.x;
        rotated.y *= RENDER.tileScale.y;
        z *= RENDER.tileScale.z;

        //Multiply coordinate by font size
        rotated.x *= RENDER.fontPx; //!!!tileScale & fontPx could be combined and cached for one multiplication
        rotated.y *= RENDER.fontPx;
        z*= RENDER.fontPx;

        //flip y, because canvas is upside down. //!!!could canvas be flipped instead?
        rotated.y = -rotated.y;

        const correctedOrigin = {

            x: worldCanvas.width / RENDER.originPosition.x, //!!!this could definitely be cached, just has to be changed whenever originposition or canvas.width/height is changed
            y: worldCanvas.height / RENDER.originPosition.y
        
        }

        const screenX = correctedOrigin.x + rotated.x; //!!!correctedOrigin.x could instead just be a one time canvas translation, right?
        //              origin            + x (fontsize)

        //!!!^
        const screenY = correctedOrigin.y + rotated.y * (RENDER.tilt/100) - z; //tilt is divided by 100 because 100 is it's maximum value
        //              origin            +  y        / tilt/100          - z
        

        //* this code can give a curvature effect, I commented it out. the earth is flat B)
        //screenY += 0.005 * Math.pow(distanceFromCenter, RENDER.curve); //what is 0.005?
        
        return {x:screenX,y:screenY};
        
    },
    
    //render all loaded chunks
    allChunks: function() {
        for (let i in YOU.loadedChunks) {

            RENDER.chunk(TILES.chunks[YOU.loadedChunks[i]]);

        }
    },

    //render all objects in a chunk
    chunk: function (objects) {
        
        for (let i in objects) { //sort through the objects

            const tile = objects[i]; //define tile

            const isWithinRenderDistance = RENDER.isWithinRenderDistance(tile);
            const isImage = tile.char.length > 1 && tile.char != "Loading Tiles..."; //exception made for Loading Screen.

            if ( !isWithinRenderDistance ) {
                continue;
            }

            else if (isImage) {
                RENDER.image(tile,i);
            } 
            
            else {
                RENDER.character(tile,i);
            }
        }
    },

    //render a single character
    character: function (tile, i) {
        
        context.fillStyle = "black"; //* tile.color;

        let canvasCoordinate = RENDER.screenPosition(tile.x,tile.y,tile.z);
        const half = context.measureText(tile.char).width / 2; //!!!measureText is slow, could be cached
        canvasCoordinate.x -= half;

        if ( RENDER.isOutlier(tile) ) {
            context.fillStyle = '#e6e6e6';
        }

        context.fillText( //!!!fillText is slow, maybe characters could be cached as images?
            tile.char,
            canvasCoordinate.x,
            canvasCoordinate.y
        );
        
    },

    //render a single image
    image: function (tile, i) {

        const size = RENDER.fontPx * 0.8; //!!!could be cached in setFont

        let canvasCoordinate = RENDER.screenPosition(tile.x,tile.y,tile.z);
        const half = size / 2;
        canvasCoordinate.x -= half;
        canvasCoordinate.y -= size;

        if ( RENDER.isOutlier(tile) ) { //!!!Instead of checking all the time, this could check only if highligter mode is enabled. Toggling the mode should also reset the globalAlpha.
            context.globalAlpha = 0.5;
        } else {
            context.globalAlpha = 1;
        }

        const image = document.getElementById(tile.char); //!!!image variables could already exist in object array

        //draw image
        context.drawImage(
            image,
            Math.round(canvasCoordinate.x),
            Math.round(canvasCoordinate.y),
            Math.round(size),//width
            Math.round(size),//height
        );

    },

    voxelModel(model) { //Very experimental & should be refactored

        for (let i in model.array) { //sort through the objects

            const trueTile = model.array[i]; //define tile //!!!wtf is trueTile

            const object = {
                x: YOU.view.x + trueTile.x + model.x,
                y: YOU.view.y + trueTile.y + model.y,
                z: YOU.view.z + trueTile.z + model.z,
                char: trueTile.char,
                color: trueTile.color
            }

            const origin = {
                x: YOU.view.x + model.x,
                y: YOU.view.y + model.y,
                z: YOU.view.z + model.z
            }

            //*

            // Define pitch, roll, and yaw angles (in radians)
            const pitch = model.pitch; // 45 degrees
            const roll =  model.roll;  // 30 degrees
            const yaw = model.yaw;   // 60 degrees

            // Define rotation matrices for each axis
            function rotateX(theta) {
            return [
                [1, 0, 0],
                [0, Math.cos(theta), -Math.sin(theta)],
                [0, Math.sin(theta), Math.cos(theta)]
            ];
            }

            function rotateY(theta) {
            return [
                [Math.cos(theta), 0, Math.sin(theta)],
                [0, 1, 0],
                [-Math.sin(theta), 0, Math.cos(theta)]
            ];
            }

            function rotateZ(theta) {
            return [
                [Math.cos(theta), -Math.sin(theta), 0],
                [Math.sin(theta), Math.cos(theta), 0],
                [0, 0, 1]
            ];
            }

            // Translate the object to the origin
            object.x -= origin.x;
            object.y -= origin.y;
            object.z -= origin.z;

            // Apply the rotations
            const rotationMatrix = rotateX(pitch).map((row, i) => {
            return row.map((val, j) => {
                return row.reduce((acc, cur, k) => {
                return acc + cur * rotateY(yaw)[k][j];
                }, 0);
            });
            });

            const finalRotationMatrix = rotationMatrix.map((row, i) => {
            return row.map((val, j) => {
                return row.reduce((acc, cur, k) => {
                return acc + cur * rotateZ(roll)[k][j];
                }, 0);
            });
            });

            const rotatedObject = {
            x: finalRotationMatrix[0][0] * object.x + finalRotationMatrix[0][1] * object.y + finalRotationMatrix[0][2] * object.z,
            y: finalRotationMatrix[1][0] * object.x + finalRotationMatrix[1][1] * object.y + finalRotationMatrix[1][2] * object.z,
            z: finalRotationMatrix[2][0] * object.x + finalRotationMatrix[2][1] * object.y + finalRotationMatrix[2][2] * object.z
            };

            // Translate the object back to its original position
            rotatedObject.x += origin.x;
            rotatedObject.y += origin.y;
            rotatedObject.z += origin.z;

            rotatedObject.char = object.char;
            //*
                RENDER.character(rotatedObject,i); //!!!could putting in tile let us get rid of YOU.view.x?

            //*
        }
    },

    point(tile,i) {

        context.fillStyle = "#bfbfbf"; //* tile.color;

        let canvasCoordinate = RENDER.screenPosition(tile.x,tile.y,tile.z); //!!!maybe boxes should be +0.5 and characters should be normal
        const half = RENDER.fontPx / 25; //!!!could be cached
        canvasCoordinate.x -= half;

        if ( RENDER.isOutlier(tile) ) {
            context.fillStyle = '#e6e6e6';
        }

        context.fillRect(canvasCoordinate.x,canvasCoordinate.y,half*2,half*2); //!!! could be cached as image? debug feature anyways

    },
    
    line(tile1,tile2) {

        context.fillStyle = "black"; //!!!tile.color;

        let canvasCoordinateStart = RENDER.screenPosition(tile1.x,tile1.y,tile1.z); //!!!maybe boxes should be +0.5 and characters should be normal
        let canvasCoordinateEnd = RENDER.screenPosition(tile2.x,tile2.y,tile2.z); //!!!maybe boxes should be +0.5 and characters should be normal

        // if ( RENDER.isOutlier(tile) ) {
        //     context.fillStyle = '#e6e6e6';
        // }

        context.moveTo(canvasCoordinateStart.x, canvasCoordinateStart.y);
        context.lineTo(canvasCoordinateEnd.x, canvasCoordinateEnd.y);
        context.stroke(); //!!! should it wait for the end to stroke?
    },

    solidShape(objects) {

        context.beginPath();
        //context.fillStyle = "cyan"; //!!!tile.color;

        for (i in objects) {

            const screenPoint = RENDER.screenPosition(
                objects[i].x,
                objects[i].y,
                objects[i].z
            );
            

            if (i == 0) {
                context.moveTo(screenPoint.x, screenPoint.y);
            }
            else {
                context.lineTo(screenPoint.x, screenPoint.y);
            }
           
        }

        context.fill();
        context.closePath();

    },

    outlineShape() {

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

    generateCharacterModel: function(x,y,z,char) { //!!! unfinished

        const underscoreNorthSouth = {
            start: 0,
            end: 0,
        }

    },
    
    generateBox: function (x,y,z,length,width,height) { //!!! could use comments or refactoring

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
    
    box: function (x,y,z,length,width,height) { //!!! should this use screenPosition?
        
        const faces = RENDER.generateBox(x,y,z,length,width,height).faces;
        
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

    groundCircle: function (x,y,z,radius) {

        let coords = [ //*this would need to be more flexible to render circles in 3d space.
            {x:x,y:y+radius,z:z},
            {x:x,y:y-radius,z:z},
            {x:x+radius,y:y,z:z},
            {x:x-radius,y:y,z:z}
        ];

        let points = [];

        let circleOrigin = {x, y, z};
        
        for (let i in coords) {

            RENDER.line(
                {
                    x: 0,
                    y: 0,
                    z: 50,
                },
                {
                    x: coords[i].x,
                    y: coords[i].y,
                    z: coords[i].z,
                }
            );

            //test character
            RENDER.character(
                {
                    x: coords[i].x,
                    y: coords[i].y,
                    z: coords[i].z,
                    char: "↓"
                }
            );

            //rotate coords
            coords[i] = RENDER.rotatePoint(circleOrigin.x,circleOrigin.y,coords[i].x,coords[i].y,-RENDER.rotation);
            coords[i].z = 0;

            //assign to point
            points[i] = RENDER.screenPosition(coords[i].x,coords[i].y,coords[i].z);

        }


        RENDER.rotatePoint()

        // Sort points based on y-coordinate in ascending order
        points.sort((a, b) => {
            if (a.y !== b.y) {
              return a.y - b.y;
            } else {
              return a.x - b.x;
            }
        });

        // Calculate the center of the ellipse
        const centerX = (points[0].x + points[1].x + points[2].x + points[3].x) / 4;
        const centerY = (points[0].y + points[1].y + points[2].y + points[3].y) / 4;

        // Calculate the width and height of the ellipse
        const a = Math.abs(points[2].x - points[1].x) / 2;
        const b = Math.abs(points[3].y - points[0].y) / 2;


        // Draw the ellipse
        context.beginPath();
        context.ellipse(centerX, centerY, a, b, 0, 0, 2 * Math.PI);
        context.stroke();
    },
    
    //cursor and selected plane
    selected: function() {

        context.strokeStyle = "#bfbfbf";

        RENDER.box(YOU.coords.x-(15*4),YOU.coords.y-(15*4),0,2*(15*4),2*(15*4),0); //box

        RENDER.box(YOU.coords.x,YOU.coords.y+(15*4)-2,0,4,0,0); //notch

        let circleRadius = YOU.stamina/6;

        RENDER.point({x:YOU.coords.x,y:YOU.coords.y+circleRadius,z:YOU.coords.z});
        RENDER.point({x:YOU.coords.x+circleRadius,y:YOU.coords.y,z:YOU.coords.z});
        RENDER.point({x:YOU.coords.x,y:YOU.coords.y-circleRadius,z:YOU.coords.z});
        RENDER.point({x:YOU.coords.x-circleRadius,y:YOU.coords.y,z:YOU.coords.z});
        // RENDER.point(x,y-5,z),
        // RENDER.point(x+5,y,z),
        // RENDER.point(x-5,y,z)

        if (MOUSE.leftClickDown) {
            //view center
            RENDER.character(
                {
                    x: YOU.view.x,
                    y: YOU.view.y,
                    z: YOU.view.z,
                    char: "⮛"
                }
            );

            
        }
        //if (MOUSE.leftClickDown || YOU.stamina < 100) {
            RENDER.groundCircle(YOU.coords.x,YOU.coords.y,YOU.coords.z,YOU.stamina/6);
        //}
        

        context.strokeStyle = "black"; //* CURSOR.select.color;

        RENDER.character(
            {
                x: YOU.coords.x,
                y: YOU.coords.y,
                z: YOU.coords.z,
                char: "☖"
            }
        );
        RENDER.character(
            {
                x: YOU.coords.x,
                y: YOU.coords.y,
                z: YOU.coords.z+1,
                char: "⚇"
            }
        )

        //3d cursor
        if (CURSOR.plane.mode == "horizontal") {
            RENDER.box(CURSOR.select.x-0.5,CURSOR.select.y-0.5,CURSOR.select.z,1,1,0.5);
        }
        else if (CURSOR.plane.facing[1] == "y") {
            RENDER.box(CURSOR.select.x-0.5,CURSOR.select.y+0.25-0.5,CURSOR.select.z,0.5,1,1);
        } else {
            RENDER.box(CURSOR.select.x+0.25-0.5,CURSOR.select.y-0.5,CURSOR.select.z,1,0.5,1);
        }
        
        RENDER.box(CURSOR.select.x,CURSOR.select.y,CURSOR.select.z,0,0,-CURSOR.select.z); //!!!kinda hacky cursor line, too thick

        
        if (typeof CURSOR.radiusTiles[0] !== 'undefined') {
            RENDER.drawShape(CURSOR.radiusTiles[CURSOR.radiusTiles.length-1].face);
        }
    },
    
}

window.addEventListener("load", RENDER.setFont); //!!!can this be set to a better format?