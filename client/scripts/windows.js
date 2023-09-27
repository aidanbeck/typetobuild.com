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

        //Create element and elementTab objects
        let element;
        let elementTab;
        
        if (elementData instanceof Array) {

            //if elementData is an array, that means the function is being fed existing objects to use.
            //format is [element, elementTab]
            element = elementData[0];
            elementTab = elementData[1];
        
        } else {

            //if the element is a number, it is being fed a windowId to find and then use.
            element = document.getElementById("window" + elementData);
            elementTab = document.getElementById("window" + elementData + "Tab");
        
        }
        
        //*Should this element JUST take the id number? that would make it less complicated.
        //!!!No, that wouldn't work, because during build it needs to manipulate the element object before it is added to the page
        //TODO: BUT, maybe the build function could be modified so that it is directed after it gets appended?
        //?I'm just adding this line becuase I'm using all the colors in this VScode extension and it looks really pretty.

        //Direct Window Tab
        elementTab.innerHTML = object.name; //*Could have an image too

        //Direct Arrows
        WINDOWS.directArrows(element, object);

        //Direct Address
        WINDOWS.directAddress(element, object);

        //Direct Sidebar
        WINDOWS.directSidebar(element, object);

        //Direct Contents
        WINDOWS.directContents(element, object);
    },

    directArrows: function(element, object) {

        //grab templates
        const undoTemplate = document.querySelector('.inventoryUndo'); //is this guarenteed to get the template?
        const redoTemplate = document.querySelector('.inventoryRedo');
                
        //clone templates so we can modify them
        const undoElement = undoTemplate.cloneNode(true);
        const redoElement = redoTemplate.cloneNode(true);

        //get existing elements
        let undoExisting = element.querySelector('.inventoryUndo');
        let redoExisting = element.querySelector('.inventoryRedo');

        //HISTORY STATS
        if (element.timeTravel) {
            element.timeTravel = false;
        } else {
            element.historyPosition++;
            element.history[element.historyPosition] = object;
            element.history.length = element.historyPosition + 1; //clears future. Wow this actually works?
        }

        //UNDO ARROW
        function clickUndo() {

            element.timeTravel = true;
            element.historyPosition--;
            WINDOWS.direct(element.windowNumber, element.history[element.historyPosition]);            
    
        }
        //REDO ARROW
        function clickRedo() {

            element.timeTravel = true;
            element.historyPosition++;
            WINDOWS.direct(element.windowNumber, element.history[element.historyPosition]);            
    
        }

        //UNDO
        if (element.historyPosition > 1) { //if there is a position behind current historyposition
            //!!!^it's weird that it starts at 1 but if the array has nothing it breaks so it's probably fine for not but still technically wrong

            //make it selectable and not blank
            undoElement.classList.remove('blank');
            undoElement.classList.add('selectable');

            //add event listener
            undoElement.addEventListener('click', clickUndo);

        } else {
            //make it blank and unselectable
            undoElement.classList.add('blank');
            undoElement.classList.remove('selectable');
        }

        //REDO
        if (element.historyPosition < element.history.length - 1) { //if there is an object ahead of current historyposition

            //make it selectable and not blank
            redoElement.classList.remove('blank');
            redoElement.classList.add('selectable');

            //add event listener
            redoElement.addEventListener('click', clickRedo);

        } else {
            //make it blank and unselectable
            redoElement.classList.add('blank');
            redoElement.classList.remove('selectable');
        }

        //APPLY NEW ELEMENTS
        undoExisting.replaceWith(undoElement);
        redoExisting.replaceWith(redoElement);

    },

    directAddress: function(element, object) {

        //!!!just steal the stuff from the arrows, that'll probably work. just make it so it doesn't change the history position

        //grab templates
        const childTemplate = document.querySelectorAll('.inventoryDirectoryField')[2];
        //!!![1] is the weird middle thing. Maybe that should be a different class.
        const parentTemplate = document.querySelectorAll('.inventoryDirectoryField')[0];

        //clone templates so we can modify them
        const childElement = childTemplate.cloneNode(true);
        const parentElement = parentTemplate.cloneNode(true);

        //get existing elements
        let childExisting = element.querySelectorAll('.inventoryDirectoryField')[2];
        let parentExisting = element.querySelectorAll('.inventoryDirectoryField')[0];

        //PARENT ELEMENT
        function parentClick() {
            WINDOWS.direct(element.windowNumber, object.parent);
        }

        parentElement.addEventListener('click', parentClick);
        parentElement.innerHTML = object.parent.name;

        //CHILD
        childElement.innerHTML = object.name;

        //APPLY NEW ELEMENTS
        childExisting.replaceWith(childElement);
        parentExisting.replaceWith(parentElement);

    },

    directSidebar: function(element, object) {
        //!!!TODO make functional
    },

    directContents: function(element, object) {
        
        //!!! should detect if folder is a list or grid folder or non-container
        //* Should this function be separated into list, grid, and non-container functions?

        //get template item
        const listItemTemplate = element.querySelector('.inventoryListItem'); //!!!should be an #? how does build do it?

        //clear contents
        element.querySelector('.inventoryList').innerHTML = "";

        //add all the items to gui //*This is only for list items
        for (let i in object.contains) {
            if (object.contains[i].icon !== undefined) { //Makes sure item is defined. Messy tho :(

                //create a new element
                const listItem = listItemTemplate.cloneNode(true);
                
                //clear innerHTML
                listItem.innerHTML = "";

                //image
                if (object.contains[i].icon.length > 1) {
                    listItem.innerHTML += '<img src="imgs/dust/' + object.contains[i].icon + '.png">';
                } else {
                    listItem.innerHTML += '<b>' + object.contains[i].icon + '</b>';
                }
                
                
                //text
                listItem.innerHTML += '<b> ' + object.contains[i].name + '</b>';
                
                //direct
                listItem.addEventListener('click', function() {
                    WINDOWS.direct(element.windowNumber, object.contains[i]);
                });

                //record object in element data (for context menu)
                listItem.object = object.contains[i];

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

        //create specific window variables
        element.windowNumber = WINDOWS.dNum;
        element.history = [object];
        element.historyPosition = 0;
        element.timeTravel = false;

        //update number of windows //!!! this could be replace with the length of WINDOWS.list
        WINDOWS.dNum++;

        //enable dragging
        WINDOWS.makeElementDraggable(element);

        //exit & minimize onclick
        element.querySelector('.inventoryMinimize').setAttribute('onclick', 'WINDOWS.minimize("' + id + '")');
        element.querySelector('.inventoryExit').setAttribute('onclick', 'WINDOWS.exit("' + id + '")');
        //tab minimize onclick
        elementTab.setAttribute('onclick', 'WINDOWS.minimize("' + id + '")');

        //customize window to object
        WINDOWS.direct([element,elementTab],object);

        //append new window to windows div
        const container = document.querySelector('#windows');
        container.appendChild(element);

        //append new tab to minimizedTabs div
        const tabContainer = document.querySelector('#minimizedTabs');
        tabContainer.appendChild(elementTab);
        
    },

    buildHolding: function(object) {
        const element = document.getElementById("holding");

        //image
        if (object.icon.length > 1) {
            element.innerHTML = '<img src="imgs/dust/' + object.icon + '.png">';
        }
        
        //text
        else {
            element.innerHTML = '<b>' + object.icon + '</b>';
        }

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
        
        //detect if is item
        function isInventoryListItem(element) {
            if (!element || element === document.body) {
                return false;
            }
            if (element.classList.contains("inventoryListItem")) {
                return true;
            }
            return isInventoryListItem(element.parentElement);
        }

        //actual detection
        if (isInventoryListItem(e.target)) {
            //!!!it could be good to do this on the onclick and then detect again on drag, that might resolve some issues
            YOU.holding = e.target.object;
            WINDOWS.buildHolding(YOU.holding);
            //should also remove original object? maybe a better moveItem function is needed.
            return;
        }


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