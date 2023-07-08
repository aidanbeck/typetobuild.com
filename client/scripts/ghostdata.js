// ghostdata.js

const GDATA = {
    
    //CONSTRUCTIONS

    phobia: {
        
        //fears:
        //alone
        //spiders
        //blood (coffin)
        //lightning (window)
        //knives
        //needles
        //noises (lightning, vaccum, clock, piano, pans)
        //fire (stove, fireplace)
        //trapped
        //dead bodies
        //germs
    },

    //ghosts, anything possessable
    entity: {
        
        "ghost": {
            name: "The Ghost",
            phobia: "something",

            panicked: false,
            alive: true,
            isPossessed: true,

            goals: [],
            relationships: [],

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:0, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                
                //my fear
                //witch doesn't say their fear

                //other's fears
                "Don't tell (name)... I think I saw some (fear).",
            
                //lore
                "I've always loved places like this.",
                "This is absolutely my aesthetic!",
                "I can't wait for the ritual. I've been waiting for this all year!",
            ],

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
                    {ability:"speak", chance:10, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "Bark!",

                //my fear
                "Woof!",

                //other's fears
                "Arf!",
            
                //lore
                "Grrr...",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

            color: "",
            dialouge: [
                //current goal
                "whooOOooO",

                //my fear
                "HwooOOoOooo",

                //other's fears
                "BoOOOoOOooo",
            
                //lore
                "BOO!",
            ],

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
                    {ability:"speak", chance:20, hasButton: false},
                    {ability:"implore", chance:10, hasButton: false},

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

        //Basement Door
        //Attic Door
        //Shortcut
        //Grave
        //FloatNode
        
        //Possessables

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
        "shovel": {
            name: "Shovel",
            action: "dig",
            image: "shovel",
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

    }
}