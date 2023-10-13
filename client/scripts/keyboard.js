// keyboard.js
// handles keyboard inputs
// also functions as a sort of "controls" or "binds" file
// also contains code for moving cursor. Should binds and cursor be moved? 
//
// listeners: keydown

const KEYBOARD = {

    rotationSnap: 15, //controls the degrees incremented by each ctrl+arrow press
    
    main: function(event) {
        
        RENDER.update();
        
        if (!event.ctrlKey) {
            event.preventDefault(); //colors can use f5's and stuff now!
        }
        
        let key = event.key;
        
        switch (key) {

            case "Delete":
                TILES.add("remove");
                CURSOR.moveSelect(1,0);
                break;

            case "Backspace":
                CURSOR.moveSelect(-1,0); //* There is some debate on the proper order of these. could be an option implemented right here
                TILES.add("remove");
                break;

            case " ":
                TILES.add("remove");
                CURSOR.moveSelect(1,0);
                break;

            case "Enter":
                CURSOR.select = CURSOR.enterSelect;
                CURSOR.moveSelect(0,-1);
                CURSOR.enterSelect = Object.assign({}, CURSOR.select);
                break;

            case "F1":
            case "F2":
            case "F3":
            case "F4":
            case "F5":    
            case "F6":
            case "F7":
            case "F8":
            case "F9":
            case "F10":
            case "F11":
            case "F12":
                KEYBOARD.fnKey(key);
                break;
            
            case "Insert":
                if (RENDER.highlighterMode) {
                    RENDER.highlighterMode = false;
                } else {
                    RENDER.highlighterMode = true;
                }
                break;
            
            case "PageUp": //!!! could instead use a depth mover in cursor

                if (CURSOR.plane.mode == "horizontal") {
                    CURSOR.select.z += 1;
                }
                else if (CURSOR.plane.facing == "+x") {
                    CURSOR.select.x += 1;
                }
                else if (CURSOR.plane.facing == "-x") {
                    CURSOR.select.x -= 1;
                }
                else if (CURSOR.plane.facing == "+y") {
                    CURSOR.select.y += 1;
                }
                else if (CURSOR.plane.facing == "-y") {
                    CURSOR.select.y -= 1;
                }
                CURSOR.correctSelect();
                CURSOR.enterSelect = Object.assign({}, CURSOR.select);
                break;

            case "PageDown": //!!! could instead use a depth mover in cursor
                    
                if (CURSOR.plane.mode == "horizontal") {
                    CURSOR.select.z += -1;
                }
                else if (CURSOR.plane.facing == "+x") {
                    CURSOR.select.x -= 1;
                }
                else if (CURSOR.plane.facing == "-x") {
                    CURSOR.select.x += 1;
                }
                else if (CURSOR.plane.facing == "+y") {
                    CURSOR.select.y -= 1;
                }
                else if (CURSOR.plane.facing == "-y") {
                    CURSOR.select.y += 1;
                }
                CURSOR.correctSelect();
                CURSOR.enterSelect = Object.assign({}, CURSOR.select);
                break;
            
            case "ArrowUp":
            case "ArrowDown":
            case "ArrowLeft":
            case "ArrowRight":

                if (event.ctrlKey) {
                    KEYBOARD.ctrlArrow(key);
                }
                else if (event.shiftKey) {
                    KEYBOARD.arrow(key);
                }
                else {
                    KEYBOARD.arrow(key);
                    CURSOR.enterSelect = Object.assign({}, CURSOR.select);
                }
                break;

            case "Escape":
                //select center tile
                CURSOR.selectTile({
                    x:Math.floor(YOU.coords.x),
                    y:Math.floor(YOU.coords.y),
                    z:0
                });
                //exit tutorial
                TUTORIAL.isInProgress = false;
                TUTORIAL.finishPhase();
                break;

            case "Alt":
            case "Tab":
            case "Home":
            case "Clear":
                TUTORIAL.toggledAltCount += 1;
                if (CURSOR.plane.mode == "horizontal") {
                    CURSOR.plane.mode = "vertical";
                } else {
                    CURSOR.plane.mode = "horizontal";
                }
                break;
            
            case "c":
                if (event.ctrlKey) {
                    KEYBOARD.copy(event);
                    break;
                }

            default:
                if (key.length == 1 && !event.ctrlKey) {

                    TILES.add(key); //add tile
                    CURSOR.moveSelect(1,0); //move cursor one to the right
                    TUTORIAL.typeToBuildCount += 1; //stats. //* stats could be a general thing that the tutorial uses instead of tut specific.
                }
                break;
        }
        
    },
    
    arrow: function(key) {

        TUTORIAL.arrowKeysCount += 1;
        
        switch (key) {
            case "ArrowLeft":
                CURSOR.moveSelect(-1,0);
                break;
            
            case "ArrowUp":
                CURSOR.moveSelect(0,1);
                break;

            case "ArrowRight":
                CURSOR.moveSelect(1,0);
                break;
                
            case "ArrowDown":
                CURSOR.moveSelect(0,-1);
                break;

        }
    },

    ctrlArrow: function(key) {
        let correctedRotation = RENDER.rotation;

        while (correctedRotation > 360 || correctedRotation < 0) { //could be moved to different function, maybe getFacing?
            if (correctedRotation > 360) {
                correctedRotation -= 360;
            }
            if (correctedRotation < 0) {
                correctedRotation += 360;
            }
        }

        let newSnap = 0;
        while (newSnap < correctedRotation) {
            newSnap += KEYBOARD.rotationSnap;
        }

        if (key == "ArrowRight") {
            RENDER.rotation = newSnap + KEYBOARD.rotationSnap;
        }
        else if (key == "ArrowLeft") {
            RENDER.rotation = newSnap - KEYBOARD.rotationSnap;
        }
        else if (key == "ArrowUp") { //this does nothing to account for vertical tilt, but no one will notice >:)
            RENDER.tilt += KEYBOARD.rotationSnap; 
        }
        else if (key == "ArrowDown") {
            RENDER.tilt -= KEYBOARD.rotationSnap;
        }
    },
    
    fnKey: function (key) {

        switch (key) {

            case "F1":
                TILES.add("backpack");
                CURSOR.select.color = CURSOR.colors[0];
                break;

            case "F2":
                TILES.add("canopener");
                CURSOR.select.color = CURSOR.colors[1];
                break;

            case "F3":
                TILES.add("crowbar");
                CURSOR.select.color = CURSOR.colors[2];
                break;

            case "F4":
                TILES.add("flashlight");
                CURSOR.select.color = CURSOR.colors[3];
                break;

            case "F5":
                TILES.add("hammer");
                CURSOR.select.color = CURSOR.colors[4];
                break;

            case "F6":
                TILES.add("molotov");
                CURSOR.select.color = CURSOR.colors[5];
                break;

            case "F7":
                TILES.add("saw");
                CURSOR.select.color = CURSOR.colors[6];
                break;

            case "F8":
                TILES.add("pallet");
                CURSOR.select.color = CURSOR.colors[7];
                break;

            case "F9":
                TILES.add("pistol");
                CURSOR.select.color = CURSOR.colors[8];
                break;

            case "F10":
                TILES.add("plank");
                CURSOR.select.color = CURSOR.colors[9];
                break;

            case "F11":
                TILES.add("radio");
                break;

            case "F12":
                TILES.add("trowel");
                break;
        }

        //move 3d cursor one to the right
        CURSOR.moveSelect(1,0); //* If FN keys are no longer used to place things, remove this line.
        
    },

    copy: function (event) {

        const selectedTile = TILES.getTile(CURSOR.select.x,CURSOR.select.y,CURSOR.select.z);

        if (typeof selectedTile.char === undefined) { //!!!if tile is undefined it gets an error
            navigator.clipboard.writeText(" ");
        }
        else {
            navigator.clipboard.writeText(selectedTile.char);
        }
        

    },

    cut: function (event) {
        const selectedTile = TILES.getTile(CURSOR.select.x,CURSOR.select.y,CURSOR.select.z);
        
        if (typeof selectedTile === undefined) {
            navigator.clipboard.writeText(" ");
        }
        else {
            navigator.clipboard.writeText(selectedTile.char);
            TILES.add("remove");
        }

        
    },

    paste: function (event) {
        
        const clipboardData = event.clipboardData;
        const pastedData = clipboardData.getData('text');

        TILES.add(pastedData);
        CURSOR.moveSelect(1,0); //move cursor one to the right

    }

}

document.addEventListener('copy', KEYBOARD.copy);
document.addEventListener('cut', KEYBOARD.cut);
document.addEventListener('paste', KEYBOARD.paste);

document.addEventListener('keydown', KEYBOARD.main);