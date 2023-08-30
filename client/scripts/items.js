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

    //Stamina: Energy Pool
    class: {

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
        Head: function(parent) {
            this.name = "Head";
            this.icon = "⚇";
            this.parent = parent;
            this.contains = [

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

            ];
        },
        FootLeft: function(parent) {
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
        },


        //Bones

        //Connectors

        //Muscles






        //ANATOMY
        //Bones
        //Joints?
        //ligaments?
        //tendons?
        //Muscles
        //ORGANS
        //Veins?
        //Nerves?

        FileFolder: function(parent) { //!!!Should it really take parent as an input during creation?
            this.name = "Hybrid FileFolder";
            this.icon = "flashdrive";
            this.parent = parent;
            this.contains = [];
        },

        Backpack: function(parent) {
            this.name = "Backpack";
            this.icon = "backpack";
            this.parent = parent;

            this.contains = [
                0,
                0,
                0,
                0,
            ];
        },

        Toothbrush: function(parent) {
            this.name = "Toothbrush";
            this.icon = "toothbrush";
            this.parent = parent;

            this.contains = [];

        },


        
        Player: function() {
            
            this.id = "player"; //class name. class behavior?
            this.type = "entity"; //class behavior? class category?
            this.icon = "&";
            this.count = 1;
            this.fitsInside = []; //neccesary? they cannot be moved

            //meta
            this.name = "LightningWB";
            this.coords = {
                x: 0,
                y: 0,
                z: 0
            };
            this.target = {
                x:0,
                y:0,
                z:0
            };
            this.loadedChunks = ["0|0"];
            this.health = 100;
            this.stamina = 100;
            this.hunger = 100;
            this.meals = 24;
            
            //inventory
            this.slots = [
                {
                    name: "head",
                    type: "head",
                    icon: "⚇"
                },
                {
                    name: "chest",
                    type: "chest",
                    icon: "☖"
                },
                {
                    name: "legs",
                    type: "legs",
                    icon: "👖"
                },
                {
                    name: "feet",
                    type: "feet",
                    icon: "d"
                },

                {
                    name: "back",
                    type: "standard",
                    icon: "B"
                },
            ];

            this.contains = [
                0,0,0,0, 0,0,0,0
            ];

        },

        Belt: function () {
            this.id = "belt";
            this.type = "clothingWaist"; //needed?
            this.name = "Simple Belt"; //meta
            this.icon = "~";
            this.count = 1;
            this.fitsInside = ["standard","waist"];

            this.slots = [
                {
                    name: "left belt",
                    icon: "~",
                    type: "standard"
                },
                {
                    name: "right belt",
                    icon: "~",
                    type: "standard"
                }
            ],

            this.contains = [0,0]; //meta
        },

        Umbrella: function () {
            this.id = "umbrella";
            this.type = "tool"; //needed?
            this.name = "Umbrella"; //meta
            this.icon = "☂";
            this.count = 1;
            this.fitsInside = ["standard"];

            this.slots = []; //needed?

            this.contains = []; //meta, needed?
        }
        
    
    }
    
}