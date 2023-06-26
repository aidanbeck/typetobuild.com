//popup window system
        
//window id's to add. make sure header id's are the same in the HTML, but followed by "Header"
dragElement(document.getElementById("Inventory"));

function exitWindow(id) {
    const element = document.getElementById(id);
    const tab = document.getElementById(id + "Tab");
    element.classList.add("inventoryContainerDeleted");

    setTimeout(function() {
        //element.remove();
        tab.remove();
    }, 100);

}

function minimizeWindow(id) {
    const element = document.getElementById(id);
    element.classList.add("inventoryContainerDeleted"); //eventually this could be different animation that shows minimizing better

    setTimeout(function() {
        element.style.display = "none";
    }, 100);

}

function maximizeWindow(id) {
    const element = document.getElementById(id);
    element.classList.add("inventoryContainerUndeleted"); //eventually this could be different animation that shows maximizing better

    setTimeout(function() {
        element.style.display = "";
    }, 100);

}

function buildWindow(object) {
    const id = "window" + 0;
    dragElement(document.getElementById(id));
}

var movingWindow = false;

//dragElement function. I didn't make this, I stole it. Mwahahahahaha, you can't stop me
function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "Header")) {
        /* if present, the header is where you move the DIV from:*/
        document.getElementById(elmnt.id + "Header").onmousedown = dragMouseDown;
    } else {
        /* otherwise, move the DIV from anywhere inside the DIV:*/
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        movingWindow = true;
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        /* stop moving when mouse button is released:*/
        document.onmouseup = null;
        document.onmousemove = null;
        movingWindow = false;
    }
}