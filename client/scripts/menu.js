//menu.js
//stuff for the right click context menu

//listeners: contextmenu, click
document.addEventListener("contextmenu", function(event) { event.preventDefault(); }); //prevent default right click menu

function createContextMenu(event) {

  let contextMenu = document.getElementById("context-menu");
  contextMenu.style.left = event.clientX + "px";
  contextMenu.style.top = event.clientY + "px";
  contextMenu.style.display = "block";

  //decide what context menu to build
  let isOnCanvas = event.target.id == "worldCanvas";

  if (isOnCanvas) {
    //use MENU.select. Could be moved from MOUSE to here.
    //Might need to modify MENU.select to be a proper item format. Especially if array is later turned to numbers.
    buildContextMenu(MENU.select);
  } else {
    buildContextMenu(event.target.object);
  }

}

function buildContextMenu(object) {

  //initialize element
  let element = document.getElementById("context-menu");
  let elementString = "<ul>";

  //Open in new window
  //!!doesn't work, i forget how object building works. Should probably use template
  elementString +="<li onclick='" + "WINDOWS.build();" + "'>" + "Open In New Window" + "</li>";

  //finalize element
  elementString += "</ul>";
  element.innerHTML = elementString;


  //Could say open or search

  //Open Object
  //Open object in new window (if a window is open)

  //View Item?
  //Open contents
  //Open components
  console.log(object);
}

function removeContextMenu() {
  let contextMenu = document.getElementById("context-menu");
  contextMenu.style.display = "none";
}

const MENU = {
    select: {x:0, y:0, z:0, char: ""},

    moveHere: function() {
      YOU.setTarget(MENU.select);
    }


}