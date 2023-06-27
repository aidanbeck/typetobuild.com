// items.js
const ITEMS = {
    //how do you stop infinite stacking slots? weight system that only targets specific problematic items?
    
    debug: {
        player: 0,
        container: 0
    },

    setup: function() {
        ITEMS.debug.player = new ITEMS.class.Player();
        ITEMS.debug.container = new ITEMS.class.Container();
        ITEMS.debug.container.contains[0] = new ITEMS.class.Belt();
        ITEMS.debug.container.contains[1] = new ITEMS.class.Umbrella();

        //ITEMS.listInventory();
    },

    buildInventoryWindow: function(object) {
        // let object = ITEMS.debug.player;

        // //display container
        // let containerString = "";
        // for (i=0; i < container.contains.length; i++) {
        //     if (container.contains[i] == 0) {
        //         containerString += container.slots[i].icon;
        //     } else {
        //         containerString += container.contains[i].icon;
        //     }
        //     containerString += "<br>"
        // }
        // document.getElementById("debugFiles").innerHTML = containerString;

    },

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

        Container: function() {
            this.id = "container";
            this.type = "placeable";
            this.name = "Small Container";
            this.icon = "◻";
            this.count = 1;
            this.fitsInside = ["standard"];

            this.slots = [
                {
                    name: "left",
                    icon: "◻",
                    type: "standard"
                },
                {
                    name: "middle",
                    icon: "◻",
                    type: "standard"
                },
                {
                    name: "right",
                    icon: "◻",
                    type: "standard"
                }
            ];

            this.contains = [
                0,
                0,
                0
            ]; //meta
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