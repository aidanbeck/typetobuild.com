// items.js
const ITEMS = {

    moveItem: function(parent1,slot1,parent2,slot2) {
        //record item at slot1
        const movedItem = parent1.contains[slot1];
        //delete item at slot1
        parent1.contains[slot1] = 0;
        //place item at slot 2
        parent2.contains[slot2] = movedItem;
        
        //!!! update inventory windows!
    },

    Container: function(parent, isGrid, space, rows, columns) {
        this.parent = parent; //may not be needed
        this.isGrid = isGrid;
        this.space = space;
        this.rows = rows;
        this.columns = columns; //!!!This means slot shapes can only be rectangular. May want to change.

        this.items = [
            0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0 //!!! could instead have a list of slots with coordinates, and each may have an item
        ];
    },

    Data: function(parent) {
        this.parent = parent; //may not be needed
        this.data = {};
        this.data.weight = 1;
    },

    //Stamina: Energy Pool
    class: {

        //Maybe every item class should have a number

        DefaultItem: function(parent) {
            this.name = "Default Item";
            this.icon = "flashdrive";
            this.parent = parent;

            //this.data = {};
            //this.contains = [];
            //this.container = new ITEMS.Container(this, false, 1, 1, 1);
        },

        Backpack: function(parent) {
            this.name = "Backpack";
            this.icon = "backpack";
            this.parent = parent;
            this.containerStyle = 0;

            this.data = {};
            this.contains = [0,0,0,0,0];
        },

        Player: function() {
            this.name = "player";
            this.icon = "&";

            this.data = {
                id: "LightningWB",
                coords: { x: 0, y: 0, z: 0 },
                target: { x: 0, y: 0, z: 0 },
                loadedChunks: ["0|0"],
            };

        },


        //BIOLOGY

        temporaryHuman: function(parent) {
            this.name = "PlayerUsername";
            this.icon = "&";
            this.parent = parent;
            this.data = {

                //this.health = 100;
                //this.stamina = 100;
                //this.hunger = 100;
                //this.meals = 24;

            };
            this.contains = [
            
            ];
        },

        //The Primary Human Body
        Human: function(parent) {
            this.name = "Human";
            this.icon = "&";
            this.parent = parent;
            this.contains = [

                //this is using parts. Maybe parts should be grouped together with sections (Head, Body, Legs, Feet)
                new ITEMS.class.Head(this),

                new ITEMS.class.Torso(this),
                new ITEMS.class.ArmRight(this),
                new ITEMS.class.ArmLeft(this),
                
                new ITEMS.class.HandRight(this),
                new ITEMS.class.LegRight(this),
                new ITEMS.class.LegLeft(this),
                new ITEMS.class.HandLeft(this),
                
                new ITEMS.class.FootRight(this),
                new ITEMS.class.FootLeft(this),
            ];
        },

        //Body Parts
        //Each one should eventually track it's skin/fat
        //Each one should eventually track all bones, organs, muscles, joints, and tendons inside of it.
        //For now, I will mostly treat it as a black box and expand.
        Head: function(parent) {
            this.name = "Head";
            this.icon = "⚇";
            this.parent = parent;
            this.contains = [
                //BLACK BOX:
                //Brain
                //Mouth

            ];
        },
        Torso: function(parent) {
            this.name = "Torso";
            this.icon = "☖";
            this.parent = parent;
            this.contains = [
                new ITEMS.class.Stomach(this),
                new ITEMS.class.Heart(this),
                new ITEMS.class.Lung(this),
                new ITEMS.class.Lung(this),

                //Spine
            ];
        },
        ArmRight: function(parent) {
            this.name = "Arm (Right)";
            this.icon = ">";
            this.parent = parent;
            this.contains = [

            ];
        },
        ArmLeft: function(parent) { 
            this.name = "Arm (Left)";
            this.icon = "<";
            this.parent = parent;
            this.contains = [

            ];
        },
        HandRight: function(parent) {
            this.name = "Hand (Right)";
            this.icon = ".";
            this.parent = parent;
            this.contains = [
                    
            ];
        },
        HandLeft: function(parent) {
            this.name = "Hand (Left)";
            this.icon = ".";
            this.parent = parent;
            this.contains = [
                    
            ];
        },
        LegRight: function(parent) { //!!!Left leg & Right leg could be combined with each other. This could be really good actually.
            this.name = "Leg (Right)";
            this.icon = "\\";
            this.parent = parent;
            this.contains = [

            ];
        },
        LegLeft: function(parent) {
            this.name = "Leg (Left)";
            this.icon = "/";
            this.parent = parent;
            this.contains = [

            ];
        },
        FootRight: function(parent) {
            this.name = "Foot (Right)";
            this.icon = "b";
            this.parent = parent;
            this.contains = [

                //BONES (26):
                //tarsus (7 bones of differnet types), is the back of the foot
                //metatarsus (5 bones), leads up to 5 toes
                //phalanges (14 bones), 2 in the big toe, 3 in the rest

                //JOINTS (33):
                //tarsometatarsal joints (5), between tarsus and metatarsus
                //metatarsophalangeal joints (5), between metatarsus and phalanges
                //interphalangeal joints (14), between phalanges

                //Tendons? Ligaments?

                //MUSCLES (20?):
                //Anterior/Posterior I won't worry about for now, as they originate from the leg. They will likely connect here eventually though.
                //TOP OF FOOT
                //  -Extensor Digitorum Brevis
                //  -Extensor Hallucis Brevis
                //  *Both are inside tendons
                //  *"arise on the calcaneus and extend into the dorsal aponeurosis of digits one to four, just beyond the penultimate joints"
                //  *They act to dorsiflex the toes and assist in eversion and inversion of the foot
                //BIG TOE MUSCLES

            ];
        },
        FootLeft: function(parent) { //!!!Could be variant of foot? How should I do similar items?
            this.name = "Foot (Left)";
            this.icon = "d";
            this.parent = parent;
            this.contains = [

            ];
        },

        //Organs
        Stomach: function(parent) {
            this.name = "Stomach";
            this.icon = "O";
            this.parent = parent;
            this.contains = [

            ];
        },
        Heart: function(parent) {
            this.name = "Heart";
            this.icon = "3";
            this.parent = parent;
            this.contains = [
                    
            ];
        },
        Lung: function(parent) {
            this.name = "Lung";
            this.icon = "D";
            this.parent = parent;
            this.contains = [

            ];
        }

        //Bones
        //Connectors
        //Muscles
    }
}