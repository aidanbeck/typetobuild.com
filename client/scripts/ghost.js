// ghost.js

const GHOST = {
    
    //CONSTRUCTIONS

    //ghosts, anything possessable
    entity: {

        door: function(id,toRoom,toId,isBarricaded) { //there will be multiple doors, so it will be a function
            this.id = id;
            this.to = {
                room: toRoom,
                id: toId,
            }
            this.isBarricaded = isBarricaded;
        },

        //piano
        //vacuum cleaner
        //spider web
        //bloody
        //needle
        //thunder/lightning
        //alone
        //trapped
        //germs
        
        "ghost": {
            name: "The Ghost",
            ability: "possess"
        },

        "witch": {
            name: "The Witch",
            fear: 0,
            alive: true,
            inventory: [],
            phobia: "blood",
            goal: "",
            relationships: [],
            actions: [],
            ability: "",
            isPossessed: false
        },

        "jock": {
            name: "The Jock",
            fear: 0,
            alive: true,
            inventory: [],
            phobia: "spiders",
            goal: "",
            relationships: [],
            actions: [],
            ability: "strength", //break barricades
            isPossessed: false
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
            name: "family room",
            items: [],
            entities: []
        },
        "dining": {
            name: "dining room",
            items: [],
            entities: []
        },
        "kitchen": {
            name: "kitchen",
            items: [],
            entities: []
        },
        "living": {
            name: "living room",
            items: [],
            entities: []
        },
    },

    item: {

        board: function(id) { //there could be multiple boards, so it is a function
            this.id = id;
            this.name = "Wooden Board";
            this.action = "barricade"; //!!! should barricade be an ability function?
        },
        "basementKey": {
            name: "Basement Key",
            action: "unlockBasement"
        },
        "atticKey": {
            name: "Attic Key", //!!! should it be named something more obscure?
            action: "unlockAttic" //!!! ability function?
        },
        "book": {
            name: "Necronomicon",
            action: "intruct" //cant be used by ghost?
        },
        "gun": {
            name: "Pistol",
            action: "shoot"
        },
        "totem": {
            name: "Totem of Revival",
            action: "revive"
        }

    },

    ability: {

        "useDoor": function (room,entity,door) { //room is the room the entity is in. Can we get that by other means and not require it for the function??
        
            if (!door.isBarricaded) {
                GHOST.moveToRoom(room,door.to.room,entity);
                //entity.position = door.to.id's position
            }
        
        },

        "pickupItem": function () {

        },

        "float": function () {

        },

        "implore": function() {

        },

        "speak": function() { //NPC's only

        },

        "pace": function() {

        },

        "possess": function() {

        },

        "strength": function() {

        },

        "trap": function() { //how does this work?

        },

        "bite": function() {

        },

        "lie": function() {

        },

        "useShortcut": function() {

        },


        //PASSIVES
        //invisible?
        //accurate
        //smell
        //detect
        //prevent posession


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



    setup: function() {

        //add ghost and witch to family room
        GHOST.room.family.entities["ghost"] = GHOST.entity.ghost;
        GHOST.room.family.entities["witch"] = GHOST.entity.witch;
        GHOST.room.family.entities["jock"] = GHOST.entity.jock;
        GHOST.room.living.items["basementKey"] = GHOST.item.basementKey;
    
        GHOST.logRooms();
    },

    logRooms: function() {
        let rooms = GHOST.room;

        for (let i in rooms) {
            console.log("--"+rooms[i].name+"--");

            let roomEntities = rooms[i].entities;
            for (let j in roomEntities) {
                console.log(roomEntities[j].name);
            }

            let roomItems = rooms[i].items;
            for (let a in roomItems) {
                console.log(roomItems[a].name);
            }

        }

    },

    moveToRoom: function(roomStart,roomEnd,entity) {
        GHOST.room[roomEnd].entities[entity] = GHOST.room[roomStart].entities[entity]; //clone entity to new room
        delete GHOST.room[roomStart].entities[entity]; //delete entity from first room
    },

    renderRoom: function (room) {
        //print background image, offset
        //print items
        //print entities spaced apart
        //print entities, eventually at their coordinates, stretched/rotated, and sorted top to bottom
        //add arrow buttons if ghost

        //if cursor is inside entity box, highlight it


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
    }

}


GHOST.setup();