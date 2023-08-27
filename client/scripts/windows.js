//popup window system

const WINDOWS = {

    list: {},

    exit: function(id) {
        const element = document.getElementById(id);
        const tab = document.getElementById(id + "Tab");
        element.classList.remove("show");
        tab.remove();

        setTimeout(function() {
            element.remove();
        }, 100);
    },

    minimize: function(id) {
        const element = document.getElementById(id);
        const tab = document.getElementById(id + "Tab");
        element.classList.remove("show"); //eventually this could be different animation that shows minimizing better
        tab.setAttribute('onclick', 'WINDOWS.maximize("' + id + '")');

        setTimeout(function() {
            element.style.display = "none";
        }, 100);
    
    },

    maximize: function(id) {
        const element = document.getElementById(id);
        const tab = document.getElementById(id + "Tab");
        element.style.display = "";
        tab.setAttribute('onclick', 'WINDOWS.minimize("' + id + '")');
        
    
        setTimeout(function() {
            element.classList.add("show"); //eventually this could be different animation that shows maximizing better
        }, 1);
    },

    direct: function(elementData, object) {
        //HANDLE GETTING ELEMENT OBJECT
        let element;
        let elementTab;
        
        if (elementData instanceof Array) {
            element = elementData[0];
            elementTab = elementData[1];
        } else {
            element = document.getElementById("window" + elementData);
            elementTab = document.getElementById("window" + elementData + "Tab");
            console.log("window" + elementData + "Tab");
        }               
        
        //Direct Window Tab
        elementTab.innerHTML = object.name; //*Could have an image too

        //Direct Address Bar
        WINDOWS.directAddressBar(element, object);

        //Direct Sidebar
        WINDOWS.directSidebar(element, object);

        //Direct Contents
        WINDOWS.directContents(element, object);
    },

    directAddressBar: function(element, object) {
        //ADDRESS BAR
        //!!!First, the window needs to keep every object it has directed to in a list.
        //!!!Then, it also needs to keep track of where it currently is on that list.
        //!!!THEN, if the arrows are pressed, it needs to change the current number but NOT add any objects to the list.
        //!!!AND ALSO, if the object has changed, it needs to show the current version and not an old saved version.
        //!!!AND ALSO ALSO, IF THE OBJECT DOESN'T EXIST ANYMORE, IDK WHAT IT SHOULD DO
        //? get forwards
        //? get backwards
        //? apply forwards & backwards. Make it not blank and selectable.
        //? if one doesn't have one, make that blank and unselectable

        //get current directory
        const name = object.name;

        //get list of directories.
        let dirList = [];
        let dirIteration = object;
        while (dirIteration.parent !== undefined) {

            dirIteration = dirIteration.parent;
            dirList[dirList.length] = dirIteration;
        
        }
        dirList.reverse(); //!!!Should it really reverse?

        element.querySelectorAll('.inventoryDirectoryField')[2].innerHTML = name; //!!! should dividers be a different class? probably!? also not bolded. css?
        element.querySelectorAll('.inventoryDirectoryField')[2].onclick = "WINDOWS.direct(" + object + ")";
        //This should clone templates instead, so that any directory length can be used

    },

    directSidebar: function(element, object) {
        //!!!TODO make functional
    },

    directContents: function(element, object) {
        
        //!!! should detect if folder is a list or grid folder or non-container
        //!!! Should this function be separated into list, grid, and non-container? What is a non-container?

        //get template item
        const listItemTemplate = element.querySelector('.inventoryListItem'); //!!!should be an #? how does build do it?

        //add all the items to gui //*This is only for list items
        for (let i in object.contains) {
            if (object.contains[i].icon !== undefined) { //Makes sure item is defined. Messy tho :(

                //create a new element
                const listItem = listItemTemplate.cloneNode(true);
                
                //clear innerHTML
                listItem.innerHTML = "";

                //image
                listItem.innerHTML += '<img src="imgs/dust/' + object.contains[i].icon + '.png">';
                
                //text
                listItem.innerHTML += '<b> ' + object.contains[i].name + '</b>'; //!!!is bold
                
                //direct
                listItem.setAttribute('onclick', 'WINDOWS.direct("' + element.windowNumber + "," + object.contains[i] + '")'); //!!!Very Important. The reason this doesn't work is because element & elementTab are sent from build, where it has all the needed objects aready. However, when it is directing from a button, it doesn't do that right.
                //!!!Potential solution: this could take the input of the element id and the tab id, or even just the element id and it can grab the tab id itself.

                //!!!does it need an id?

                //append item to list
                element.querySelector('.inventoryList').appendChild(listItem);

            }
        }
        //remove template item
        listItemTemplate.remove();
    },

    dNum:0, //window number //!!!temporary

    build: function(object) { //this will take an inventory object as an input, and create a new window with it's contents
        
        //grab templates
        const template = document.querySelector('#inventoryTemplate');
        const tabTemplate = document.querySelector('#inventoryTemplateTab');
        
        //clone templates
        const element = template.cloneNode(true);
        const elementTab = tabTemplate.cloneNode(true);

        //set id's
        const id = "window" + WINDOWS.dNum;
        const tabId = "tab" + WINDOWS.dNum;
        element.id = id;
        elementTab.id = id + "Tab";
        //update number of windows //!!! ^this could be replace with the length of WINDOWS.list
        WINDOWS.dNum++;

        //enable dragging
        WINDOWS.makeElementDraggable(element);

        //exit & minimize onclick
        element.querySelector('.inventoryMinimize').setAttribute('onclick', 'WINDOWS.minimize("' + id + '")');
        element.querySelector('.inventoryExit').setAttribute('onclick', 'WINDOWS.exit("' + id + '")');
        //tab minimize onclick
        elementTab.setAttribute('onclick', 'WINDOWS.minimize("' + id + '")');

        //create specific window variables
        element.windowNumber = WINDOWS.dNum -1; //!!!kinda jank!
        element.history = [object];
        element.historyPosition = 0;

        //customize window to object
        WINDOWS.direct([element,elementTab],object);

        //append new window to windows div
        const container = document.querySelector('#windows');
        container.appendChild(element);

        //append new tab to minimizedTabs div
        const tabContainer = document.querySelector('#minimizedTabs');
        tabContainer.appendChild(elementTab);
        
    },


    //WINDOW DRAGGING
    //!!! could be made WAY better with https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
    makeElementDraggable: function(element) {
        var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        if (document.getElementById(element.id + "Header")) {
            /* if present, the header is where you move the DIV from:*/
            document.getElementById(element.id + "Header").onmousedown = function(e) {
                WINDOWS.mouseDownOnElement(e, element);
            };
        } else {
            /* otherwise, move the DIV from anywhere inside the DIV:*/
            element.onmousedown = function(e) {
                WINDOWS.mouseDownOnElement(e, element);
            };
        }
    },

    mouseDownOnElement: function (e,element) {

        element.style.zIndex = "" + RENDER.frameCounter; //should be counted more efficiently

        movingWindow = true;
        //e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = function() {
            WINDOWS.closeDragElement();
        };
        //call a function whenever the cursor moves:
        document.onmousemove = function(e) {
            WINDOWS.moveElementWithMouse(e, element);
        };
    },

    moveElementWithMouse: function (e,element) {
        //e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    },

    closeDragElement: function () {
        /* stop moving when mouse button is released:*/
        document.onmouseup = null;
        document.onmousemove = null;
        movingWindow = false;
    }
}


//window id's to add. make sure header id's are the same in the HTML, but followed by "Header"
WINDOWS.makeElementDraggable(document.getElementById("holding"));
WINDOWS.makeElementDraggable(document.getElementById("optionsMenu"));