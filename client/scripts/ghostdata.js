// ghostdata.js

const GDATA = {
    
    phobia: {
        
        "alone": {
            quote: {
                self: "Don’t you dare leave me alone in here!",
                other1: "Someone stick by ",
                other2: ", I don’t think they can handle being alone.",
            }
            //if in a room by themself for more than 10 seconds
        },
        "needles": {
            quote: {
                self: "Yuck! I bet people have been doing drugs in here and leaving the needles behind.",
                other1: "I thought I was a scaredy cat, but ",
                other2: " can't even handle needles!",
            }
            //use needle item, or just it on ground
        },
        "trapped": {
            quote: {
                self: "I for one don't want to be stuck in this creepy old building!",
                other1: "",
                other2: " has been making sure none of the doors lock behind us.",
            }
            //inside a trap, barricaded in a room.
        },
        "body": {
            quote: {
                self: "None of you better die! I don't know if I could handle seeing a dead body right now.",
                other1: "Make sure ",
                other2: " does't see the grave, they hate dead bodies.",
            }
            //grave item, encounter dead body
        },


        "spiders": {
            quote: {
                self: "I'm out of here if I see even one spider.",
                other1: "Don't tell ",
                other2: ", but this place is crawling with spiders!",
            }
            //web1 haunt, web2 haunt
        },
        "blood": {
            quote: {
                self: "If this goes south and you start bleeding, I don't want to see it.",
                other1: "Ow! I just cut myself on a nail! Don't tell ",
                other2: ".",
            }
            //mirror haunt, coffin haunt
        },
        "lightning": { //WB
            quote: {
                self: "One mississippi, two mississippi, three mississippi… only three miles away.",
                other1: "We picked a bad night for this, ",
                other2: " can't focus when it's storming.",
            }
            //window1 haunt, window2 haunt, window3 haunt
        },
        "knives": {
            quote: {
                self: "This is the type of place where people get stabbed.",
                other1: "I'm gonna keep my pocket knife in my pocket, for ",
                other2: "'s sake.",
            }
            //knives1 haunt, knives2 haunt
        },
        "noises": {
            quote: {
                self: "Don't make sudden noises, I'm already scared enough as is.",
                other1: "Talk quietly around ",
                other2: ", They’ll freak out at any sudden noises.",
            }
            //vaccum1 haunt, vaccum2 haunt, clock haunt, piano haunt, pans haunt, toilet haunt
        },
        "fire": {
            quote: {
                self: "We're all doomed, this place is begging to go up in flames.",
                other1: "",
                other2: " keeps talking about how easily old buildings like this go up in flames.",
            }
            //stove haunt, fireplace haunt
        },
        "germs": {
            quote: {
                self: "This place is so gross! I just know I'm gonna get sick.",
                other1: "",
                other2: " made me put hand sanitizer on before we came in...",
            }
            //trash1 haunt, trash2 haunt
        }

    },

    goal: {

        //shovel > grave
        
        //picture frame
        
        //Basement Key > Attic Key > Attic 
        //               Heart 
        
        holder: "witch",

        //? Witch gives you goal > You accomplish goal > You Seek Witch > Witch gives you new goal
        
        //!!!what happens when a goal gets un-accomplished?
        //!!!what happens when a goal gets accomplished but not everyone knows?
        
        "witch": {
            floor: false,
            accomplished: false,
            dialouge:[
                "Have you seen the Witch recently?",
                "Where did the Witch go?",
                "I wonder if the Witch needs me to do anything."
            ]
        },
        "picture": {
            floor: 1,
            accomplished: false,
            dialouge:[
                "I wonder what he looked like, back when he was alive.",
                "So we need a photograph for the ritual?",
                "There has to be a picture around here somewhere."
            ]
        },
        "shovel": {
            accomplished: false,
            floor: 1,
            next: "grave",
            dialouge: [
                "This place feels like a maze.",
                "Where would I keep my shovel if I were a ghost?",
                "I said we should have brought a shovel, but now I'm stuck looking for one."
            ]
        },
        "grave": {
            floor: 1,
            accomplished: false,
            dialouge:[
                "I hear this guy is buried in his own backyard. Weird.",
                "I wish we could cast this spell without his corpse.",
                "How do I get to the backyard again?"
            ]
        },

        "basementKey": {
            floor: 2,
            accomplished: false,
            dialouge:[
                "I keep getting lost in here",
                "Who locks their basement? They must have something to hide.",
                "A key? That could be hidden under anything!",
                "This is like finding a needle in a haystack.",
                "How are we supposed to find a key in a house this big.",
            ]
        },
        "atticKey": {
            floor: 0,
            accomplished: false,
            dialouge:[
                "I was told there's a pentagram in the attic. This must be some crazy spell.",
                "So this guy locked his basement and attic, but not his front door?",
                "We should map this place out, it might be easier to search that way."
            ]
        },
        "heart": {
            floor: 1,
            accomplished: false,
            dialouge:[
                "What kind of guy keeps their heart in a jar?",
                "So we need his heart to vanquish his soul?",
                "This spell keeps getting weirder.",
                "Yuck, a heart in a jar. I don't know if I even want to find it."
            ]
        },

        "attic": {
            //second floor
            accomplished: false,
            dialouge:[
                "That ghost is gonna eat it!",
                "Do we finally get to cast the spell?",
                "It's almost over!"
            ]
        },

    },

    //ghosts, anything possessable
    entity: {
        
        //!!!wrong body voice lines

        "ghost": {
            name: "The Ghost",
            id: "ghost",
            phobia: "something",

            panicked: false,
            alive: true,
            isPossessed: true,

            goals: [],
            relationships: [],

            color: "#51ba8f",
            currentQuote: "whooOOooO",
            quoteCooldown: 50,
            dialouge: [
                "whooOOooO",
                "HwooOOoOooo",
                "BoOOOoOOooo",
                "BOO!",
            ],
            talkStats: {
                ownFear: 0,
                otherFear: 0,
                topic: 0,
                lore: 0,
                confident: true
            },

            body: {
                room: "foyer",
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
            id: "witch",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#494182",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "This house really fits my aesthetic.",
        		"I've spent months preparing for this.",
                "Tonight has to go perfectly."
            ],
            talkStats: {
                ownFear: 0,
                otherFear: 50,
                topic: 0,
                lore: 50,
                confident: true
            },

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
                    {ability:"useDoor", chance:10, hasButton: false},
                    {ability:"pace", chance:40, hasButton: false},
                    {ability:"pickupItem", chance:65, hasButton: false},
                    {ability:"speak", chance:5, hasButton: false},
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
            id: "trapper",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#293f21",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "I just want to trap a ghost!",
		        "This ghost better watch out for my traps!",
		        "Solving mysteries and building traps!"
            ],
            talkStats: {
                ownFear: 25,
                otherFear: 25,
                topic: 10,
                lore: 40,
                confident: true
            },

            body: {
                room: "living",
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
                    {ability:"useDoor", chance:40, hasButton: false},
                    {ability:"pace", chance:40, hasButton: false},
                    {ability:"pickupItem", chance:15, hasButton: false},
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
            id: "security",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#2b4e95",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "Did I leave the door unlocked?",
		        "These kids are in over their heads.",
		        "This place is off limits for a reason."
            ],
            talkStats: {
                ownFear: 50,
                otherFear: 0,
                topic: 0,
                lore: 50,
                confident: true
            },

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
                    {ability:"useDoor", chance:75, hasButton: false},
                    {ability:"pace", chance:40, hasButton: false},
                    {ability:"pickupItem", chance:0, hasButton: false},
                    {ability:"speak", chance:15, hasButton: false},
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
            id: "hunter",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#F8c53a",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "I've spent so long looking for proof!",
                "No one is gonna believe this.",
                "A real ghost! I can't believe it."
            ],
            talkStats: {
                ownFear: 40,
                otherFear: 20,
                topic: 20,
                lore: 20,
                confident: true
            },

            body: {
                room: "living",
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
                    {ability:"useDoor", chance:20, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:35, hasButton: false},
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
            id: "dog",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#3a2f24",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "Bark!",
                "Woof!",
                "Woof Woof!",
                "Arf!",
                "Grrr..."
            ],
            talkStats: {
                ownFear: 25,
                otherFear: 25,
                topic: 25,
                lore: 25,
                confident: true
            },

            body: {
                room: "living",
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
                    {ability:"useDoor", chance:15, hasButton: false},
                    {ability:"pace", chance:90, hasButton: false},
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
            id: "cheerleader",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#e27285",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "Gimme a G! Gimme an H! Gimme an O! ...Not the time?",
                "The Hunter said there was a ghost here, but I didn't think it was really true.",
                "We're safe here, right?"
            ],
            talkStats: {
                ownFear: 35,
                otherFear: 25,
                topic: 25,
                lore: 15,
                confident: true
            },

            body: {
                room: "living",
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
                    {ability:"useDoor", chance:25, hasButton: false},
                    {ability:"pace", chance:75, hasButton: false},
                    {ability:"pickupItem", chance:35, hasButton: false},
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
            id: "jock",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#801f1",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "I hope once this ghost is gone my nightmares will go away.",
                "I'll start playing better when I stop having these nightmares.",
                "I can't wait to get out of here and back on the field."
            ],
            talkStats: {
                ownFear: 20,
                otherFear: 20,
                topic: 25,
                lore: 35,
                confident: true
            },

            body: {
                room: "living",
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
                    {ability:"useDoor", chance:35, hasButton: false},
                    {ability:"pace", chance:75, hasButton: false},
                    {ability:"pickupItem", chance:35, hasButton: false},
                    {ability:"speak", chance:10, hasButton: false},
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
            id: "priest",
            phobia: "blood",

            panicked: false,
            alive: true,
            isPossessed: false,

            goals: [],
            relationships: [],

            color: "#050403",
            currentQuote:"",
            quoteCooldown: 0,
            dialouge: [
                "I will end your torment!",
		        "These children need to find god.",
		        "If I am to rest, this evil must be vanquished!"
            ],
            talkStats: {
                ownFear: 50,
                otherFear: 0,
                topic: 25,
                lore: 25,
                confident: true
            },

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
                    {ability:"useDoor", chance:10, hasButton: false},
                    {ability:"pace", chance:50, hasButton: false},
                    {ability:"pickupItem", chance:35, hasButton: false},
                    {ability:"speak", chance:15, hasButton: false},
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
        "foyer": {
            id: "foyer",
            image: "foyer",
            items: [],
            entities: []
        },
        "living": {
            id: "living",
            image: "livingroom",
            items: [],
            entities: []
        },
        "garage": {
            id: "garage",
            image: "garage",
            items: [],
            entities: []
        },
        "dining": {
            id: "dining",
            image: "diningroom",
            items: [],
            entities: []
        },
        "kitchen": {
            id: "kitchen",
            image: "kitchen",
            items: [],
            entities: []
        },
        "hall": {
            id: "hall",
            image: "hall",
            items: [],
            entities: []
        },
        "yard": {
            id: "yard",
            image: "yard",
            items: [],
            entities: []
        },

        //BASEMENT
        "basementRoom1": {
            id: "basementRoom1",
            image: "basementRoom1",
            items: [],
            entities: []
        },
        "basementRoom2": {
            id: "basementRoom2",
            image: "basementRoom2",
            items: [],
            entities: []
        },
        "basementRoom3": {
            id: "basementRoom3",
            image: "basementRoom3",
            items: [],
            entities: []
        },

        //UPSTAIRS
        "stairwell": {
            id: "stairwell",
            image: "stairwell",
            items: [],
            entities: []
        },
        "bedroom": {
            id: "bedroom",
            image: "bedroom",
            items: [],
            entities: []
        },
        "bathroom": {
            id: "bathroom",
            image: "bathroom",
            items: [],
            entities: []
        },
        "study": {
            id: "study",
            image: "study",
            items: [],
            entities: []
        },

        //ATTIC
        "attic": {
            id: "attic",
            image: "attic", //!!! Temporary! should be attic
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
            this.isLocked = false;
            this.room
            this.x = x;
            this.y = y;
            this.image = "Door";
            this.type = "door";
        },

        lockedDoor: function(x,y,id,startRoom,endRoom,toId,isBarricaded,isLocked,key) { //there will be multiple doors, so it will be a function
            this.id = id;
            this.to = {
                room: endRoom,
                id: toId,
            }
            this.isBarricaded = isBarricaded;
            this.isLocked = isLocked;
            this.key = key;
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

        //grave
        //remains
        //heart

        //intruderCorpse

        "picture": {
            name: "Picture",
            action: "picture",
            image: "picture",
            type: "item",

            room: "bedroom",
            x:-1,
            y:0
        },

        "needle": {
            name: "Needle",
            action: "needle",
            image: "needle",
            type: "item",

            room: "bathroom",
            x:2,
            y:1
        },

        "basementKey": {
            name: "Basement Key",
            action: "unlockBasement",
            image: "silverKey",
            type: "item",

            room: "study",
            x:0,
            y:0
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

            room:"foyer",
            x:0,
            y:0
        },
        "gun": {
            name: "Pistol",
            action: "shoot",
            image: "gun",
            type: "item",

            room:"foyer",
            x:0,
            y:1
        },
        "totem": {
            name: "Totem of Revival",
            action: "revive",
            image: "reviveTotem",
            type: "item",

            room:"living",
            x:2,
            y:1
        }

    }
}