// events.js
// handles the text adventure locations system

//links should be array for everything, and certain classes will let certain indexes have certain purposes
var EVENT = {
    
    main: function () {

        //walls
        EVENT.event[0] = new EVENT.class.Wall(0,null,null); //top
        EVENT.event[1] = new EVENT.class.Wall(1,null,null); //right
        EVENT.event[2] = new EVENT.class.Wall(2,null,null); //bottom
        EVENT.event[3] = new EVENT.class.Wall(3,null,null); //left
        //floor and ceiling
        EVENT.event[4] = new EVENT.class.FloorCeiling(4,null,null); //floor
        EVENT.event[5] = new EVENT.class.FloorCeiling(5,null,null); //ceiling
        //node
        EVENT.event[6] = new EVENT.class.SectorNode(6,[0,1,2,3,4,5,13]); //13 is door added at end
        //link up walls
        EVENT.event[0].link1 = 7;
        EVENT.event[1].link1 = 7;
        EVENT.event[2].link1 = 7;
        EVENT.event[3].link1 = 7;
        //link up foor and ceiling
        EVENT.event[4].link1 = 7;
        EVENT.event[5].link2 = 7; //link 2 means that this object is this room's ceiling

        //walls for room 2, which is to the right
        EVENT.event[7] =  new EVENT.class.Wall(7,null,null); //top
        EVENT.event[8] =  new EVENT.class.Wall(8,null,null); //right
        EVENT.event[9] =  new EVENT.class.Wall(9,null,null); //bottom
        //left is object 1
        //floor and ceiling
        EVENT.event[10] = new EVENT.class.FloorCeiling(10,null,null); //floor
        EVENT.event[11] = new EVENT.class.FloorCeiling(11,null,null); //ceiling
        //node 2
        EVENT.event[12] = new EVENT.class.SectorNode(12,[7,8,9,1,10,11,13]); //13 is door added at end
        //link up walls
        EVENT.event[7].link1 = 7;
        EVENT.event[8].link1 = 8;
        EVENT.event[9].link1 = 9;
        EVENT.event[1].link1 = 1;
        //link up foor and ceiling
        EVENT.event[10].link1 = 10;
        EVENT.event[11].link2 = 11; //link 2 means that this object is this room's ceiling

        //door in between
        EVENT.event[13] = new EVENT.class.Door(13,6,12,1);

    },

    event: [],

    link: function (a,b) {

        if (a.class == "SectorNode") {
            a.links[a.links.length] = b.id;
        }

        if (a.class == "") {

        }
        
        //this is so confusing, and unfinished. I'd like for it to take arguments of "a" and "b" and add them both as links to eachother
        //but currently, the links system is different for each class. SectorNode just has a links array, but the other classes have a link1, link2, and sometimes link3 variable

    },

    logSectorLinks: function (sector, type) {
        for (i = 0; i < sector.links.length; i++) {
            let linkedClass = EVENT.event[sector.links[i]].class;
            let linkedId = EVENT.event[sector.links[i]].id;

            if (type == linkedClass || type == "*") {
                console.log(linkedClass, linkedId);
            }

        }
    },

    class: {

        SectorNode: function (id,links) { //a "room" object that keeps track of all the objects within that perspective point
            
            this.class = "SectorNode";
            this.id = id;

            //this.title = title;
            //this.description = description;
            this.links = links; //array of numbers, which refer to the positions of other objects in the main event array;

        },

        Wall: function (id,link1, link2) { //horizontally separates two sector nodes
            
            this.class = "Wall";
            this.id = id;

            this.link1 = link1;
            this.link2 = link2; //is it okay that a wall only separates two sectors?

            //material, health, maxhealth, destroyed?, seethrough, 

        },

        FloorCeiling: function (id,link1,link2) { //vertically separates two sector nodes
            
            this.class = "FloorCeiling";
            this.id = id;

            this.link1 = link1;
            this.link2 = link2; //should it differentiate what is above and what is below?

        },

        Door: function (id,link1,link2,link3) { //standard door
            
            this.class = "Door";
            this.id = id;

            this.link1 = link1; //first node
            this.link2 = link2; //second node
            this.link3 = link3; //wall

            //opened, closed, locked, jammed
            //wooden door, metal door, glass door, garage door, locked door, vault door, vent?

        },

        Element: function (id,a,b,c,d) { //test element
            
            this.class = "Element";
            this.id = id;

            this.a = a;
            this.b = b;
            this.c = c;
            this.d = d;

            //zombie, computer, loot, dirt, debri, water, washing machine, electrical panel (attached), pipes & wires (attached to walls/ceilings),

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
