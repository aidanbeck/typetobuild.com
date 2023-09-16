//menu.js
//stuff for the right click context menu

//listeners: contextmenu, click
document.addEventListener("contextmenu", function(event) { event.preventDefault(); }); //prevent default right click menu

function createContextMenu(event) {

  let contextMenu = document.getElementById("contextMenuParent");
  contextMenu.style.left = event.clientX + "px";
  contextMenu.style.top = event.clientY + "px";
  contextMenu.style.display = "block";

  //decide what context menu to build
  const isOnCanvas = event.target.id == "worldCanvas";

  if (isOnCanvas) {
    //use MENU.select. Could be moved from MOUSE to here.
    //Might need to modify MENU.select to be a proper item format. Especially if array is later turned to numbers.
    buildContextMenu(MENU.select);
  } else {
    buildContextMenu(event.target.object);
  }

}

function buildContextMenu(object) {

  //clear context menu
  let clearElements = document.getElementsByClassName('contextChoice');
  while(clearElements.length > 0){
    clearElements[0].parentNode.removeChild(clearElements[0]);
  }

  //create element
  const element = document.createElement('li');

  //onclick
  element.addEventListener('click', function() {
    WINDOWS.build(object);
    removeContextMenu();
  });

  //innerHTML
  element.innerHTML = "Open " + object.name + " in new window";

  //remove id (makes visible)
  element.removeAttribute("id");

  //remove id (makes visible)
  element.setAttribute("class", "contextChoice");

  //append new window to windows div
  const container = document.querySelector('#contextMenu');
  container.appendChild(element);


  //Open in new window

  //Could say open or search

  //Open Object
  //Open object in new window (if a window is open)

  //View Item?
  //Open contents
  //Open components
}

function removeContextMenu() {
  let contextMenu = document.getElementById("contextMenuParent");
  contextMenu.style.display = "none";
}

const MENU = {
    select: {x:0, y:0, z:0, char: ""},

    moveHere: function() {
      YOU.setTarget(MENU.select);
    }

}