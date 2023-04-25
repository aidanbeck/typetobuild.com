//menu.js
//stuff for the right click context menu

//listeners: contextmenu, click

document.addEventListener("contextmenu", function(event) {
  event.preventDefault();
  let contextMenu = document.getElementById("context-menu");
  contextMenu.style.left = event.clientX + "px";
  contextMenu.style.top = event.clientY + "px";
  contextMenu.style.display = "block";
});

document.addEventListener("click", function(event) {
  let contextMenu = document.getElementById("context-menu");
  contextMenu.style.display = "none";
});

const MENU = {
    
}

const subtitle = document.querySelector(".subtitle");

//subtitle.classList.add("show");

function showSubTitle(header,string) {

    let newHTML = "<strong><div style='font-size:25px'>" + header + "</div> " + string + " </strong>";

    document.getElementsByClassName('subtitle')[0].innerHTML = newHTML;

    subtitle.classList.add("show");
}