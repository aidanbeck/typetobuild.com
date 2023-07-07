// ghost.js

const GHOST = {
    
    //ghosts, doors, anything possessable
    entity: {
        
        ghost: {
            
        },

        door: {
            id: "",
            to: {
                room: "",
                id: ""
            },
            barricaded: false,

        },

        witch: {
            fear: 0,
            alive: true,
            inventory: [],
            phobia: "blood",
            goal: "",
            relationships: [],
            actions: [],
            ability: "",
        },

        jock: {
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
        family: {
            name: "family room",
            items: [],
            entities: []
        },
        dining: {
            name: "dining room",
            items: [],
            entities: []
        },
        kitchen: {
            name: "kitchen",
            items: [],
            entities: []
        },
        living: {
            name: "living room",
            items: [],
            entities: []
        },
    },

    item: {

    }
}
