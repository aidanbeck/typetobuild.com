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

        ITEMS.listInventory();
    },

    listInventory: function() {
        let player = ITEMS.debug.player;
        let container = ITEMS.debug.container;

        //display clothes
        let clothesString = "Clothes: ";
        for (i=0; i < player.contains.length; i++) {
            if (player.contains[i] == 0) {
                clothesString += player.slots[i].icon;
            } else {
                clothesString += player.contains[i].icon;
            }
        }
        console.log(clothesString);

        //display hotbar
        let hotbarString = "Hotbar: ";
        for (i=0; i < player.contains.length; i++) {


            if (player.contains[i] != 0) {

                const item = player.contains[i];

                for (j = 0; j < item.slots.length; j++) {
                    hotbarString += item.slots[j].icon;
                }
                
            }
        }
        console.log(hotbarString);

        //display container
        let containerString = "";
        for (i=0; i < container.contains.length; i++) {
            if (container.contains[i] == 0) {
                containerString += container.slots[i].icon;
            } else {
                containerString += container.contains[i].icon;
            }
            containerString += "<br>"
        }
        document.getElementById("debugFiles").innerHTML = containerString;

    },

    moveItem: function(parent1,slot1,parent2,slot2) {
        //record item at slot1
        const movedItem = parent1.contains[slot1];
        //delete item at slot1
        parent1.contains[slot1] = 0;
        //place item at slot 2
        parent2.contains[slot2] = movedItem;
        
        ITEMS.listInventory();

    },



    //Stamina: Energy Pool
    class: {

        Player: function() {
            
            this.id = "player"; //class name. class behavior?
            this.type = "entity"; //class behavior? class category?
            this.icon = "&";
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
                    name: "shoes",
                    type: "shoes",
                    icon: "d"
                },

                {
                    name: "back",
                    type: "standard", //let you put anything on your back?
                    icon: "B"
                },
                {
                    name: "jacket",
                    type: "jacket",
                    icon: "☗"
                },
                {
                    name: "waist",
                    type: "waist",
                    icon: "-"
                },
                {
                    name: "socks",
                    type: "socks",
                    icon: "b"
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
            this.fitsInside = ["standard"];

            this.slots = []; //needed?

            this.contains = []; //meta, needed?
        }
        
    
    }
    
}