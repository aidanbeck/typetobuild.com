// events.js
// handles the text adventure locations system

//links should be array for everything, and certain classes will let certain indexes have certain purposes
const EVENT = {
    
    main: function () {

        EVENT.event[0] = new EVENT.class.Node(0,[],"room 1","room description");
        EVENT.event[1] = new EVENT.class.Path(1,[],"path");
        EVENT.linkObjects(EVENT.event[0],EVENT.event[1]);

        EVENT.event[2] = new EVENT.class.Node(2,[],"room 2","room description 2");
        EVENT.linkObjects(EVENT.event[1],EVENT.event[2]);

        //EVENT.eventScreenBuilder(EVENT.event[0]);

    },

    event: [],

    eventScreenBuilder: function (node) {

        console.log("");
        console.log(node.title);
        console.log(node.description);

        for (let i = 0; i < node.links.length; i++) {

            const object = EVENT.event[node.links[i]];

            console.log(object.class + ": " + object.title);
        
        }

        //if i is a path, run pathbuilder

    },

    pathBuilder: function () {
        //take the path
        //loop through it's links
        //find out how path should appear & behave
        //what it should look like, where it should go, what should happen if gone through, what else can be done to it

        //should paths also be able to link to objects? but wouldn't that just make them also nodes? is that okay?
    },

    addNode: function () {

    },

    //link two objects together
    linkObjects: function (a,b) {

        //currently only nodes and paths can link to things.

        if (a.class == "Node" || a.class == "Path") {

            if (!EVENT.isLinkedTo(a,b)) {
                console.log(b.id);
                a.links[a.links.length] = b.id;
            }

        }

        if (b.class == "Node" || b.class == "Path") {

            if (!EVENT.isLinkedTo(b,a)) {

                console.log(a.id);
                b.links[b.links.length] = a.id;

            }
        }

    },

    isLinkedTo: function (a, b) { //returns if a links to b

        for (let i = 0; i < a.links.length; i++) {

            if (a.links[i] == b.id) {
                return true;
            }
        
        }

        return false;
    },

    class: {

        Node: function (id,links,title,description) { //a point the player can be, also keeps track of objects the player can see from this point
            
            this.class = "Node";
            this.id = id;

            this.title = title;
            this.description = description;

            this.links = links; //array of numbers, which refer to the positions of other objects in the main event array;

        },

        Path: function (id,links,title) { //bridges two points. Can link to other objects which changes it's behavior
            
            this.class = "Path";
            this.id = id;

            this.title = title;
            //this.description = description;

            this.links = links; //array of numbers, which refer to the positions of other objects in the main event array;

        },

        Wall: function (id,title) { //horizontally separates two sector nodes
            
            this.class = "Wall";
            this.id = id;
            
            this.title = title

            //material, health, maxhealth, destroyed?, seethrough, 

        },

        Door: function (id,title) { //standard door
            
            this.class = "Door";
            this.id = id;

            this.title = title;

            //opened, closed, locked, jammed
            //wooden door, metal door, glass door, garage door, locked door, vault door, vent?

        },

    },


}


//the "items" inventory should probably be separate from the "building" inventory(?), or bulding materials should stack insanely high

//key: open locked door
//screwdriver: opens vents, panels
//shovel: digs holes, displaces soil
//ladder: can be placed and lets you climb
//sledge hammer: destroy walls (structural integrity?)
//something to increase structural integrity?


//ELEMENTS
//node: a place to be

//exit: enter event / leave event
//clearable exits: you can unlock a door, open an alternate exit, break a window, and be let out or back inside. Different kind of normal exit?

//loot: the thing you want

//path: move between nodes
//collapsing path: a path that can be disabled. Triggered by walking through it or something else. ?should all paths be collapseable but just not have the trigger? should you be able to clear a collapsed path?

//wall: becomes a path if destroyed

//broken glass: causes noise when walked across. Alerts zombies, maybe damages feet. ?should this be on a node, or on a path? either? can it be brushed away?

//door: placed in a path. has to be opened to be walked through? keeps zombies out? can be jammed? reduces noise?
//locked door: cannot be opened without a key item

//zombie: will deal damage if in the same room as you when a turn is taken. If you use a path, it will attempt to follow upon the next path.