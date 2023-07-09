// ghostlogic.js

const GLOGIC = {

    ability: {

        //GLOGIC.ability.useDoor("fromLiving","ghost");
        "useDoor": function (entity,doorId) { //everyone



            if (typeof doorId === 'undefined' && entity == "ghost") {
                doorId = CURSOR.lastSelect.id;
                entity = "ghost";
            } else {

                let room = GDATA.entity[entity].body.room;

                let doorlist = [];
                

                for (let i in room.items) {
                    if (room.items[i].image == "Door") {
                        doorlist[doorlist.length] = room.items[i].id;
                    }
                }

                let randomAction = GLOGIC.random(0,doorlist.length-1);
                doorId = doorlist[randomAction];

            }

            const roomStart = GDATA.entity[entity].body.room;
            const door = GDATA.room[roomStart].items[doorId];

            if (!door.isBarricaded) {
                GLOGIC.moveToRoom(roomStart,door.to.room,entity);

                //set entity's coords to the door's coords
                console.log(roomStart,door.to.id);

                GDATA.entity[entity].body.x = GDATA.room[door.to.room].items[door.to.id].x;
                GDATA.entity[entity].body.y = GDATA.room[door.to.room].items[door.to.id].y;
                
                GLOGIC.buildAbilitiesHtml('ghost');
                GLOGIC.buildRoom();
            }
        
        },

        "pickupItem": function (entity, itemId) { //everyone, priority

            if (typeof itemId === 'undefined') {
                itemId = CURSOR.lastSelect.name;
                entity = "ghost";
            }

            const roomStart = GDATA.entity[entity].body.room;
            const item = GDATA.room[roomStart].items[itemId];

            if (item.type == "item") {
                GLOGIC.moveToInventory(roomStart,itemId,entity);
                //!!!item.position = body's position. is this really needed?
                GLOGIC.buildAbilitiesHtml('ghost');
                GLOGIC.buildRoom();
            }
            
        },

        "possess": function(bodyStealer,bodyStolen) { //only undead. NPCS can only possess empty hosts?
            
            bodyStolen = CURSOR.lastSelect.id;

            let shellBody = JSON.parse(JSON.stringify(
                GDATA.entity[bodyStealer].body
            ));

            let newBody = JSON.parse(JSON.stringify(
                GDATA.entity[bodyStolen].body
            ));

            //add body to stealer
            GDATA.entity[bodyStealer].body = newBody; //!!! what happens to the ghost body?

            //add lost soul to shell if there is one
            if (shellBody.image != "Ghost") {
                GDATA.entity[bodyStolen].body = shellBody;
            } else {
                GDATA.entity[bodyStolen].body = {};
            }
            

            //remove entity from old room
            //delete GDATA.room[roomStart].entities[entity];

            GLOGIC.buildAbilitiesHtml('ghost');
            GLOGIC.buildRoom();

        },

        "pace": function(entityId) { //everyone
            if (typeof entityId === 'undefined') {
                entityId = "ghost";
            }

            

            let entity = GDATA.entity[entityId];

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
            
            let randomSpot = validCoordinates[GLOGIC.random(0,validCoordinates.length-1)]; //!!! this all needs work
            

            entity.body.x = randomSpot.x;
            entity.body.y = randomSpot.y;

            GLOGIC.buildAbilitiesHtml('ghost');
            GLOGIC.buildRoom();

        },

        "speak": function(entity) { //only NPCS

            if (typeof entity === 'undefined') {
                entity = "ghost";
            }

            //dialouges:
            //currentQuote:
            //quoteCooldown: 0
            // talkStats: {
            //     ownFear: 0,
            //     otherFear: 0,
            //     topic: 0,
            //     lore: 0,
            //     confident: true
            // },

            const dialouges = GDATA.entity[entity].dialouge;
            //

            const line = dialouges[GLOGIC.random(0,dialouges.length-1)]; //!!! cases to handle variables & goals. stats based on how often they speak, and when they do, what about.

            //!!! alternate lines for if they know a ghost is listening

            GDATA.entity[entity].currentQuote = line;
            GDATA.entity[entity].quoteCooldown = line.length;

            GLOGIC.buildAbilitiesHtml('ghost');
            GLOGIC.buildRoom();

        },

        "float": function () { //only undead
            //!!! todo add floating node item
        },

        "implore": function(implorer,speaker) { //only player or close relationships //!!! 0% chance, or chance with condition?

            if (typeof implorer === 'undefined') {
                speaker = CURSOR.lastSelect.name;
                implorer = "ghost";
            }

            //!!! does it succeed? only if you're undetected? only if not over cooldown?
            GLOGIC.ability.speak(speaker);


        },

        "strength": function(entity) { //jock

            if (typeof entity === 'undefined') {
                entity = CURSOR.lastSelect.name;
            }

            //this is fine, breaking barricades will just be a passive ability
            GDATA.entity[entity].alive = false;


        },

        "trap": function() { //trapper //!!!how does this work?

        },

        "bite": function(entity) { //dog

            if (typeof entity === 'undefined') {
                entity = CURSOR.lastSelect.name;
            }

            GDATA.entity[entity].alive = false;

        },

        "lie": function() { //hunter, but only when possessed.

            //if ghost
                //increase room confidence
            //else if ghostfloating
                //decrease room confidence
            //ekse if ghostposessing
                //detected!

            //!!!write voice lines

        },

        "call": function() { //witch

            //on a cooldown, people will pathfind to the witch


        },


        //PASSIVES
        //invisible? - undead
        //accurate - security
        //smell - dog
        //detect - hunter
        //prevent posession - priest
        //move faster - cheerleader


        //ITEMS
        "unlockBasement": function() {

        },
        "unlockAttic": function() {

        },
        "dig": function() {

        },



        "instruct": function() {
            //witchy magic, goes hand in hand with goals
        },
        "barricade": function(doorId,entity) {

            //entity is entity placing the barricade
            
            if (typeof doorId === 'undefined') {
                doorId = prompt("doorId");
                entity = "ghost";
            }

            const roomStart = GDATA.entity[entity].body.room;
            const door = GDATA.room[roomStart].items[doorId];

            //!!!get rid of item

            door.isBarricaded = true;
            GDATA.room[door.to.room].items[door.to.id].isBarricaded = true;//other side

        },
        "shoot": function(entity) {
            if (typeof entity === 'undefined') {
                entity = prompt("entity");
            }

            GDATA.entity[entity].alive = false;
        },
        "revive": function(entity) {

            if (typeof entity === 'undefined') {
                entity = prompt("entity");
            }

            GDATA.entity[entity].alive = true;

        },
    },


    setup: function() {

        //foyer
        GDATA.room.foyer.entities["ghost"] = GDATA.entity.ghost;

        GDATA.room.foyer.items["fromLiving"] = new GDATA.item.door(-2,0,"fromLiving","foyer","living","fromFoyer",false);
        GDATA.room.foyer.items["fromHall"] = new GDATA.item.door(0,2,"fromHall","foyer","hall","fromFoyer",false);
        GDATA.room.foyer.items["fromDining"] = new GDATA.item.door(2,0,"fromDining","foyer","dining","fromFoyer",false);
        
        //living
        GDATA.room.living.items["fromFoyer"] = new GDATA.item.door(2,-1,"fromFoyer","living","foyer","fromLiving",false);
        GDATA.room.living.items["fromGarage"] = new GDATA.item.door(-2,1,"fromGarage","living","garage","fromLiving",false);
        GDATA.room.living.items["fromHall"] = new GDATA.item.door(2,1,"fromHall","living","hall","fromLiving",false);

        //garage
        GDATA.room.garage.items["fromLiving"] = new GDATA.item.door(2,1,"fromLiving","garage","living","fromGarage",false);

        //dining
        GDATA.room.dining.items["fromFoyer"] = new GDATA.item.door(-2,-1,"fromFoyer","dining","foyer","fromDining",false);
        GDATA.room.dining.items["fromHall"] = new GDATA.item.door(-1,2,"fromHall","dining","hall","fromDining",false);
        GDATA.room.dining.items["fromKitchen"] = new GDATA.item.door(1,2,"fromKitchen","dining","kitchen","fromDining",false);

        //hall
        GDATA.room.hall.items["fromBasement1"] = new GDATA.item.door(-1,0,"fromBasement1","hall","basementRoom1","fromHall",false); //!!!basement should be locked
        GDATA.room.hall.items["fromStairwell"] = new GDATA.item.door(0,1,"fromStairwell","hall","stairwell","fromHall",false);
        GDATA.room.hall.items["fromFoyer"] = new GDATA.item.door(-1,-2,"fromFoyer","hall","foyer","fromHall",false);
        GDATA.room.hall.items["fromLiving"] = new GDATA.item.door(-2,-1,"fromLiving","hall","living","fromHall",false);
        GDATA.room.hall.items["fromDining"] = new GDATA.item.door(1,-2,"fromDining","hall","dining","fromHall",false);
        GDATA.room.hall.items["fromYard"] = new GDATA.item.door(1,2,"fromYard","hall","yard","fromHall",false);

        //kitchen
        GDATA.room.kitchen.items["fromDining"] = new GDATA.item.door(1,-2,"fromDining","kitchen","dining","fromKitchen",false);
        GDATA.room.kitchen.items["fromYard"] = new GDATA.item.door(-1,2,"fromYard","kitchen","yard","fromKitchen",false);

        //yard
        GDATA.room.yard.items["fromHall"] = new GDATA.item.door(-1,-2,"fromHall","yard","hall","fromYard",false);
        GDATA.room.yard.items["fromKitchen"] = new GDATA.item.door(1,-2,"fromKitchen","yard","kitchen","fromYard",false);


        //--BASEMENT--
        //basementRoom1
        GDATA.room.basementRoom1.items["fromHall"] = new GDATA.item.door(2,2,"fromHall","basementRoom1","hall","fromBasement1",false); //!!! should be locked?
        GDATA.room.basementRoom1.items["fromBasement2"] = new GDATA.item.door(1,-2,"fromBasement2","basementRoom1","basementRoom2","fromBasement1",false);
        GDATA.room.basementRoom1.items["fromBasement3"] = new GDATA.item.door(2,0,"fromBasement3","basementRoom1","basementRoom3","fromBasement1",false);
        //basementRoom2
        GDATA.room.basementRoom2.items["fromBasement1"] = new GDATA.item.door(1, 2,"fromBasement1","basementRoom2","basementRoom1","fromBasement2",false);
        GDATA.room.basementRoom2.items["fromBasement3"] = new GDATA.item.door(2, 1,"fromBasement3","basementRoom2","basementRoom3","fromBasement2",false);
        //basementRoom3
        GDATA.room.basementRoom3.items["fromBasement1"] = new GDATA.item.door(-2, 1,"fromBasement1","basementRoom3","basementRoom1","fromBasement3",false);
        GDATA.room.basementRoom3.items["fromBasement2"] = new GDATA.item.door(-2, -1,"fromBasement2","basementRoom3","basementRoom2","fromBasement3",false);


        //--UPSTAIRS--
        //stairwell
        GDATA.room.stairwell.items["fromHall"] = new GDATA.item.door(0,1,"fromHall","stairwell","hall","fromStairwell",false);
        GDATA.room.stairwell.items["fromBedroom"] = new GDATA.item.door(0,-2,"fromBedroom","stairwell","bedroom","fromStairwell",false);
        GDATA.room.stairwell.items["fromStudy"] = new GDATA.item.door(2,0,"fromStudy","stairwell","study","fromStairwell",false);
        //bedroom
        GDATA.room.bedroom.items["fromStairwell"] = new GDATA.item.door(0,2,"fromStairwell","bedroom","stairwell","fromBedroom",false);
        GDATA.room.bedroom.items["fromBathroom"] = new GDATA.item.door(2,0,"fromBathroom","bedroom","bathroom","fromBedroom",false);
        //bathroom
        GDATA.room.bathroom.items["fromBedroom"] = new GDATA.item.door(-2,0,"fromBedroom","bathroom","bedroom","fromBathroom",false);
        //study
        GDATA.room.study.items["fromStairwell"] = new GDATA.item.door(-2,1,"fromStairwell","study","stairwell","fromStudy",false);
        GDATA.room.study.items["fromAttic"] = new GDATA.item.door(-2,-2,"fromAttic","study","attic","fromStudy",false); //!!! attic should be locked 


        //--ATTIC--
        GDATA.room.attic.items["fromStudy"] = new GDATA.item.door(2,-2,"fromStudy","attic","study","fromAttic",false); //!!! should be locked?

        //PEOPLE
        GDATA.room.living.entities["trapper"] = GDATA.entity.trapper;
        GDATA.room.living.entities["hunter"] = GDATA.entity.hunter;
        GDATA.room.living.entities["dog"] = GDATA.entity.dog;
        GDATA.room.living.entities["cheerleader"] = GDATA.entity.cheerleader;
        GDATA.room.living.entities["jock"] = GDATA.entity.jock;
        GDATA.room.living.entities["witch"] = GDATA.entity.witch;
        GDATA.room.living.entities["security"] = GDATA.entity.security;
        GDATA.room.living.entities["priest"] = GDATA.entity.priest;
        // GDATA.room.living.items["basementKey"] = GDATA.item.basementKey;
        
        GLOGIC.buildRoom();
        GLOGIC.buildAbilitiesHtml("ghost");

        //animations
        window.requestAnimationFrame(GLOGIC.animate);
    },

    moveToRoom: function(roomStart,roomEnd,entity) {
        
        //add entity to new room
        GDATA.room[roomEnd].entities[entity] = GDATA.entity[entity]

        //change entity's internal room
        GDATA.entity[entity].body.room = roomEnd;

        //remove entity from old room
        delete GDATA.room[roomStart].entities[entity];

    },

    moveToInventory: function(roomStart,item,entity) {
        
        //add item to inventory
        GDATA.entity[entity].body.inventory[item] = GDATA.item[item];

        //change item's internal room
        GDATA.item[item].room = "";

        //remove entity from old room
        delete GDATA.room[roomStart].items[item];

    },

    buildRoom: function(room) { //!!! eventually this should just update the room the ghost is in, theres no reason to show any other room

        room = GDATA.room[GDATA.entity.ghost.body.room];

        //let room = GDATA.room[roomId];
        let roomArray = [];

        //background image
        roomArray[roomArray.length] = {x:0,y:-5.5,z:0,w:11,h:11,type:"bg",char:room.image}
        
        for (let i in room.items) {
            let item = room.items[i];

            if (item.type = "door") {
                roomArray[roomArray.length] = {x:item.x,y:item.y,z:0,w:1,h:1,type:"door",char:item.image,id:item.id,name:item.name}
            } else {
                roomArray[roomArray.length] = {x:item.x,y:item.y,z:0,w:1,h:1,type:"item",char:item.image,id:item.id,name:item.name}
            }
            
        }

        for (let j in room.entities) {
            let entity = room.entities[j];

            roomArray[roomArray.length] = {x:entity.body.x,y:entity.body.y,z:0,w:3,h:2,type:"entity",char:entity.body.image,color:entity.color,quote:entity.currentQuote,quoteCooldown:entity.quoteCooldown,id:entity.id,name:entity.name};
        }

        //!!! should rooms have a possessable too?

        //!!!add arrows if ghost

        TILES.chunks["0,0"] = roomArray;

    },

    buildAbilitiesHtml: function (entityId) {

        // let html = "";

        // const entity = GDATA.entity[entityId];
        
        // for (let i in entity.actions) {
        //     html += "<div onclick='GLOGIC.ability[\"";
        //     html += entity.actions[i].ability;
        //     html += "\"](\"ghost\")'>";
        //     html += entity.actions[i].ability;
        //     html += "</div>";
        // }

        // // for (let i in entity.body.inventory) {
        // //     html += "<div>";
        // //     html += entity.body.inventory[i].ability;
        // //     html += "</div>";
        // // }
        // document.getElementById("abilityButtons").innerHTML = html;

    },

    choice: function(entityId) {

        let entity = GDATA.entity[entityId];
        
        let randomPercent = GLOGIC.random(0,100);

        let actionlist = [];

        for (let i in GDATA.entity[entityId].actions) {
            if (randomPercent > GDATA.entity[entityId].actions[i].chance && 0 < GDATA.entity[entityId].actions[i].chance) {
                actionlist[actionlist.length] = entity.actions[i].ability;
                
            }
        }

        let randomAction = GLOGIC.random(0,actionlist.length-1);
        
        let chosenAction = actionlist[randomAction];

        console.log(randomPercent,chosenAction);

        //console.log (randomPercent,GDATA.entity[entityId].actions[chosenAction].chance,chosenAction);

        GLOGIC.ability[chosenAction](entityId);

        //!!!reactions to ghost are done first? then important items
    },

    animate: function (timeStamp) { //!!! what
        if (start === undefined) {
          start = timeStamp;
        }
        const elapsed = timeStamp - start;
      
        if (previousTimeStamp !== timeStamp) {
          // Math.min() is used here to make sure the element stops at exactly 200px
          const count = Math.min(0.1 * elapsed, 200);
          
        //   TILES.chunks["0,0"][1].y -= 0.01;
        //   TILES.chunks["0,0"][1].x -= 0.01;
            
          GDATA.entity.ghost.body.x -= 0.01;
          GDATA.entity.ghost.body.y -= 0.01;
          GLOGIC.buildRoom();
        

          if (count === 200) done = true;
        }
      
        if (elapsed < 2000) {
          // Stop the animation after 2 seconds
          previousTimeStamp = timeStamp;
          if (!done) {
            window.requestAnimationFrame(GLOGIC.animate);
          }
        }
    },

    random(min, max) { // min and max included 
        return Math.floor(Math.random() * (max - min + 1) + min)
    }

}

let start, previousTimeStamp;
let done = false;