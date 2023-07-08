// ghost.js

const GHOST = {
    
    //CONSTRUCTIONS

    //ghosts, anything possessable
    entity: {

        //OTHER POSSESSABLES:
        //piano - loud noise?
        //vacuum cleaner
        //spider web
        //bloody
        //dead body
        //needle ?
        //thunder/lightning ?
        //alone
        //trapped
        //germs
        
        "ghost": {
            name: "The Ghost",
            phobia: "something",

            panicked: false,
            alive: true,
            isPossessed: true,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 2,
                y: 1,
                image: "Ghost",
                actions: [
                    //special
                    {ability:"possess", chance:0, hasButton: true},

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead
                    {ability:"float",chance:0, hasButton: false},
                ],
                inventory: [],
            }


        },

        "witch": {
            name: "The Witch",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "living",
                x: -2,
                y: 2,
                image: "Witch",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "trapper": {
            name: "The Trapper",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 2,
                y: -1,
                image: "Trapper",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "security": {
            name: "The Security",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "living",
                x: -2,
                y: -2,
                image: "Security",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "hunter": {
            name: "The Hunter",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: -1,
                y: 2,
                image: "Hunter",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "dog": {
            name: "The Dog",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 1,
                y: -2,
                image: "Dog",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "cheerleader": {
            name: "The Cheerleader",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 2,
                y: 2,
                image: "Cheerleader",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "jock": {
            name: "The Jock",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 1,
                y: 2,
                image: "Jock",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },

        "priest": {
            name: "The Priest",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "living",
                x: 2,
                y: -2,
                image: "Priest",
                specialAbility: "",
                actions: [
                    //when possessed
                    {ability:"possess", chance:0, hasButton: true},
                    
                    //special
                    //{}

                    //everyone
                    {ability:"useDoor", chance:0, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},

                    //undead passive
                    {ability:"float",chance:0, hasButton: false},

                    //passive
                ],
                inventory: [],
            }
        },


        //trapper
        //security - kill, accurate
        //dog = kill, smell adjacent rooms
        //hunter - detects ghost in room, lie/gain trust
        //shortcut - move through small spaces
        //priest - prevents posession in room

    },

    room: {
        "family": {
            id: "family",
            image: "basementRoom1", //!!!Room img is temporary
            items: [],
            entities: []
        },
        "dining": {
            id: "dining",
            image: "basementRoom1",
            items: [],
            entities: []
        },
        "kitchen": {
            id: "kitchen",
            image: "basementRoom1",
            items: [],
            entities: []
        },
        "living": {
            id: "living",
            image: "basementRoom1",
            items: [],
            entities: []
        },
    },

    item: {

        door: function(x,y,id,startRoom,endRoom,toId,isBarricaded) { //there will be multiple doors, so it will be a function
            this.id = id;
            this.to = {
                room: endRoom,
                id: toId,
            }
            this.isBarricaded = isBarricaded;
            this.room
            this.x = x;
            this.y = y;
            this.image = "Door";
            this.type = "door";
        },
        board: function(id,room,x,y) { //there could be multiple boards, so it is a function
            this.id = id;
            this.room = room;
            this.x = x;
            this.y = y;
            this.name = "Wooden Board";
            this.action = "barricade";
            this.image = "board";
            this.type = "item";
        },
        "basementKey": {
            name: "Basement Key",
            action: "unlockBasement",
            image: "silverKey",
            type: "item",

            room: "family",
            x:-2,
            y:1
        },
        "atticKey": {
            name: "Attic Key",
            action: "unlockAttic",
            image: "goldenKey",
            type: "item",

            room:"living",
            x:0,
            y:0
        },
        "book": {
            name: "Necronomicon",
            action: "intruct", //cant be used by ghost?
            image: "book",
            type: "item",

            room:"kitchen",
            x:0,
            y:0
        },
        "gun": {
            name: "Pistol",
            action: "shoot",
            image: "gun",
            type: "item",

            room:"dining",
            x:0,
            y:0
        },
        "totem": {
            name: "Totem of Revival",
            action: "revive",
            image: "reviveTotem",
            type: "item",

            room:"family",
            x:2,
            y:1
        }

    },

    ability: {

        //GHOST.ability.useDoor("fromLiving","ghost");
        "useDoor": function (doorId,entity) { //everyone

            if (typeof doorId === 'undefined') {
                doorId = prompt("doorId");
                entity = "ghost";
            }

            const roomStart = GHOST.entity[entity].body.room;
            const door = GHOST.room[roomStart].items[doorId];

            if (!door.isBarricaded) {
                GHOST.moveToRoom(roomStart,door.to.room,entity);

                //set entity's coords to the door's coords
                console.log(roomStart,door.to.id);

                GHOST.entity[entity].body.x = GHOST.room[door.to.room].items[door.to.id].x;
                GHOST.entity[entity].body.y = GHOST.room[door.to.room].items[door.to.id].y;
                
                GHOST.buildAbilitiesHtml('ghost');
                GHOST.buildRoom();
            }
        
        },

        "pickupItem": function (itemId,entity) { //everyone, priority

            if (typeof itemId === 'undefined') {
                itemId = prompt("item");
                entity = "ghost";
            }

            const roomStart = GHOST.entity[entity].body.room;
            const item = GHOST.room[roomStart].items[itemId];

            if (item.type == "item") {
                GHOST.moveToInventory(roomStart,itemId,entity);
                //!!!item.position = body's position. is this really needed?
                GHOST.buildAbilitiesHtml('ghost');
                GHOST.buildRoom();
            }
            
        },

        "possess": function(bodyStolen,bodyStealer) { //only undead. NPCS can only possess empty hosts?
            if (typeof bodyStolen === 'undefined') {
                bodyStolen = prompt("bodyStolen");
                bodyStealer = "ghost";
            }

            let shellBody = JSON.parse(JSON.stringify(
                GHOST.entity[bodyStealer].body
            ));

            let newBody = JSON.parse(JSON.stringify(
                GHOST.entity[bodyStolen].body
            ));

            //add body to stealer
            GHOST.entity[bodyStealer].body = newBody; //!!! what happens to the ghost body?

            //add lost soul to shell if there is one
            if (shellBody.image != "Ghost") {
                GHOST.entity[bodyStolen].body = shellBody;
            } else {
                GHOST.entity[bodyStolen].body = {};
            }
            

            //remove entity from old room
            //delete GHOST.room[roomStart].entities[entity];

            GHOST.buildAbilitiesHtml('ghost');
            GHOST.buildRoom();

        },

        "pace": function(entityId) { //everyone
            if (typeof entityId === 'undefined') {
                entityId = "ghost";
            }

            

            let entity = GHOST.entity[entityId];

            let validCoordinates = [
                {x:2,y:2},
                {x:2,y:1},
                {x:2,y:0},
                {x:2,y:-1},
                {x:2,y:-2},

                {x:-2,y:2},
                {x:-2,y:1},
                {x:-2,y:0},
                {x:-2,y:-1},
                {x:-2,y:-2},

                {x:-1,y:2},
                {x:-1,y:-2},
                {x:1,y:2},
                {x:1,y:-2},
            ]
            
            let randomSpot = validCoordinates[GHOST.random(0,validCoordinates.length-1)]; //!!! this all needs work
            

            entity.body.x = randomSpot.x;
            entity.body.y = randomSpot.y;

            GHOST.buildAbilitiesHtml('ghost');
            GHOST.buildRoom();

        },

        "speak": function() { //only NPCS

        },

        "float": function () { //only undead

        },

        "implore": function() { //only player or close relationships //!!! 0% chance, or chance with condition?

        },

        "strength": function() { //jock

        },

        "trap": function() { //trapper //!!!how does this work?

        },

        "bite": function() { //dog

        },

        "lie": function() { //hunter, but only when possessed. //!!! maybe done by setting chance to 0

        },

        "useShortcut": function() { //cheerleader

        },


        //PASSIVES
        //invisible? - undead
        //accurate - security
        //smell - dog
        //detect - hunter
        //prevent posession - priest


        //ITEMS
        "barricade": function() {

        },
        "unlockBasement": function() {

        },
        "unlockAttic": function() {

        },
        "instruct": function() {

        },
        "shoot": function() {
            console.log("bang!");
        },
        "revive": function() {

        },
    },

    random(min, max) { // min and max included 
        return Math.floor(Math.random() * (max - min + 1) + min)
    },



    setup: function() {

        //add ghost and witch to family room
        GHOST.room.family.entities["ghost"] = GHOST.entity.ghost;
        GHOST.room.family.entities["trapper"] = GHOST.entity.trapper;
        GHOST.room.family.entities["hunter"] = GHOST.entity.hunter;
        GHOST.room.family.entities["dog"] = GHOST.entity.dog;
        GHOST.room.family.entities["cheerleader"] = GHOST.entity.cheerleader;
        GHOST.room.family.entities["jock"] = GHOST.entity.jock;

        GHOST.room.family.items["basementKey"] = GHOST.item.basementKey;
        GHOST.room.family.items["fromLiving"] = new GHOST.item.door(2,0,"fromLiving","family","living","fromFamily",false);
        
        GHOST.room.living.entities["witch"] = GHOST.entity.witch;
        GHOST.room.living.entities["security"] = GHOST.entity.security;
        GHOST.room.living.entities["priest"] = GHOST.entity.priest;
        GHOST.room.living.items["fromFamily"] = new GHOST.item.door(-2,0,"fromFamily","living","family","fromLiving",false);

        GHOST.buildRoom();
        GHOST.buildAbilitiesHtml("ghost");

        //animations
        //window.requestAnimationFrame(GHOST.animate);
    },

    moveToRoom: function(roomStart,roomEnd,entity) {
        
        //add entity to new room
        GHOST.room[roomEnd].entities[entity] = GHOST.entity[entity]

        //change entity's internal room
        GHOST.entity[entity].body.room = roomEnd;

        //remove entity from old room
        delete GHOST.room[roomStart].entities[entity];

    },

    moveToInventory: function(roomStart,item,entity) {
        
        //add item to inventory
        GHOST.entity[entity].body.inventory[item] = GHOST.item[item];

        //change item's internal room
        GHOST.item[item].room = "";

        //remove entity from old room
        delete GHOST.room[roomStart].items[item];

    },

    buildRoom: function(room) { //!!! eventually this should just update the room the ghost is in, theres no reason to show any other room

        room = GHOST.room[GHOST.entity.ghost.body.room];

        //let room = GHOST.room[roomId];
        let roomArray = [];

        //background image
        roomArray[roomArray.length] = {x:0,y:-5.5,z:0,w:11,h:11,type:"bg",char:room.image}
        
        for (let i in room.items) {
            let item = room.items[i];

            roomArray[roomArray.length] = {x:item.x,y:item.y,z:0,w:1,h:1,type:"item",char:item.image}
        }

        for (let j in room.entities) {
            let entity = room.entities[j];

            roomArray[roomArray.length] = {x:entity.body.x,y:entity.body.y,z:0,w:3,h:2,type:"entity",char:entity.body.image}; //!!!eventually this will take from their body
        }

        //!!! should rooms have a possessable too?

        //!!!add arrows if ghost

        TILES.chunks["0,0"] = roomArray;

    },

    buildAbilitiesHtml: function (entityId) {

        let html = "";

        const entity = GHOST.entity[entityId];
        
        for (let i in entity.body.actions) {
            html += "<div onclick='GHOST.ability[\"";
            html += entity.body.actions[i].ability;
            html += "\"]()'>";
            html += entity.body.actions[i].ability;
            html += "</div>";
        }

        // for (let i in entity.body.inventory) {
        //     html += "<div>";
        //     html += entity.body.inventory[i].ability;
        //     html += "</div>";
        // }

        document.getElementById("abilityButtons").innerHTML = html;

    },

    choice: function() {
        //10
        //20
        //20
        //50

        //if <= 10, do ___
        //else if <= 20, do ___
        //etc etc to decide choice.
        
        //reactions to ghost are done first? then important items
    },

    animate: function (timeStamp) { //!!! what
        if (start === undefined) {
          start = timeStamp;
        }
        const elapsed = timeStamp - start;
      
        if (previousTimeStamp !== timeStamp) {
          // Math.min() is used here to make sure the element stops at exactly 200px
          const count = Math.min(0.1 * elapsed, 200);
          TILES.chunks["0,0"][1].x += 0.05;
          if (count === 200) done = true;
        }
      
        if (elapsed < 2000) {
          // Stop the animation after 2 seconds
          previousTimeStamp = timeStamp;
          if (!done) {
            window.requestAnimationFrame(GHOST.animate);
          }
        }
      }

}

let start, previousTimeStamp;
let done = false;