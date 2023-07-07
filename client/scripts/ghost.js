// ghost.js

const GHOST = {
    
    //ghosts, anything possessable
    entity: {

        door: function() {
            this.id = "default"
            this.to = {
                id: "defaultTo",
                room: "defaultRoom"
            }
            this.isBarricaded = false;
        },
        
        "ghost": {
            name: "The Ghost",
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
            ability: "kill",
        },


        //trapper
        //security
        //dog
        //hunter
        //shortcut
        //priest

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

    },

    setup: function() {

        //add ghost and witch to family room
        GHOST.room.family.entities["ghost"] = GHOST.entity.ghost;
        GHOST.room.family.entities["witch"] = GHOST.entity.witch;
    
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

        }

        
        
    },

    moveToRoom: function(roomStart,roomEnd,entity) {
        GHOST.room[roomEnd].entities[entity] = GHOST.room[roomStart].entities[entity]; //clone entity to new room
        delete GHOST.room[roomStart].entities[entity]; //delete entity from first room
    },

    useDoor: function (room,entity,door) { //room is the room the entity is in. Can we get that by other means and not require it for the function??
        
        if (!door.isBarricaded) {
            GHOST.moveToRoom(room,door.to.room,entity);
            //entity.position = door.to.id's position
        }
    
    },

}
