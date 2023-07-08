// ghost.js

const GHOST = {
    
    //CONSTRUCTIONS

    //ghosts, anything possessable
    entity: {

        door: function(id,toRoom,toId,isBarricaded) { //there will be multiple doors, so it will be a function //!!! should door be an item, and entities just be 'players'?
            this.id = id;
            this.to = {
                room: toRoom,
                id: toId,
            }
            this.isBarricaded = isBarricaded;
        },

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
            alive: false,

            body: {
                room: "family",
                x: 0,
                y: 0,
                img: "Ghost", //!!!animations?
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
                inventory: [], //!!!book
                passives: [],
            } //!!! ^am i sure about this body format? should some abilities be attached to the soul?


        },

        "witch": {
            name: "The Witch",
            phobia: "blood", //!!!2b random

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            body: {
                room: "family",
                x: 0,
                y: 0,
                img: "Witch", //!!!animations?
                specialAbility: "",
                actions: [
                    {ability:"useDoor",chance:20},
                    {ability:"pace",chance:40},
                    {ability:"speak",chance:40},
                ],
                inventory: [], //!!!book
                passives: [],
            } //!!! ^am i sure about this body format?
        },

        "jock": {
            name: "The Jock",
            panicked: false,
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
            img: "Room", //!!!Room img is temporary. should img be char instead for easy printing?
            items: [],
            entities: []
        },
        "dining": {
            name: "dining room",
            img: "Room",
            items: [],
            entities: []
        },
        "kitchen": {
            name: "kitchen",
            img: "Room",
            items: [],
            entities: []
        },
        "living": {
            name: "living room",
            img: "Room",
            items: [],
            entities: []
        },
    },

    item: {

        //!!!should items have an x and y? should they have a room?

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

        "pace": function() { //everyone

        },

        "useDoor": function (room,entity,door) { //everyone //!!!Can we get starting room by other means and not require it for the function??
        
            if (!door.isBarricaded) {
                GHOST.moveToRoom(room,door.to.room,entity);
                //!!!entity.position = door.to.id's position
            }
        
        },

        "pickupItem": function () { //everyone, priority

        },

        "speak": function() { //only NPCS

        },

        "float": function () { //only undead

        },

        "implore": function() { //only player or close relationships //!!! 0% chance, or chance with condition?

        },

        "possess": function() { //only undead. NPCS can only possess empty hosts?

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



    setup: function() {

        //add ghost and witch to family room
        GHOST.room.family.entities["ghost"] = GHOST.entity.ghost;
        GHOST.room.family.entities["witch"] = GHOST.entity.witch;
        GHOST.room.family.entities["jock"] = GHOST.entity.jock;
        GHOST.room.living.items["basementKey"] = GHOST.item.basementKey;
    
        GHOST.logRooms();

        //animations
        window.requestAnimationFrame(GHOST.animate);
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
//!!!GHOST.setup();
