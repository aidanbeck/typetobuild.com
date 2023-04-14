// tutorial.js
// handles button prompts
// uses mental checkpoint's textures https://thoseawesomeguys.com/prompts/

const TUTORIAL = {

    rightDragCount: 0,
    leftDragCount: 0,
    typedToBuildCount: 0,
    arrowKeysCount: 0,
    toggledAltCount: 0,
    selectCount: 0,
    
    isInProgress: true,

    main: function() {
        if (TUTORIAL.isInProgress) {

            if (TUTORIAL.rightDragCount < 20) {

                // //context.fillStyle = gradient;
                // context.fillRect(0, 0, 250, 200);

                // context.fillStyle = "black";

                // context.font = "25px Courier New";
                // context.fillText(
                //     "Rotate Screen",
                //     25,
                //     65
                // );

                // context.font = "bold 30px Courier New";
                // context.drawImage(mouseRightKeyDark, 20, 40+40, 40, 40)
                // context.fillText(
                //     " + DRAG",
                //     50,
                //     65+40
                // );

            }
            else if (TUTORIAL.leftDragCount < 20) {

            }
            else if (TUTORIAL.typedToBuildCount < 20) {

            }
            else if (TUTORIAL.arrowKeysCount < 20) {

            }
            else if (TUTORIAL.toggledAltCount < 20) {

            }
            else if (TUTORIAL.selectCount < 20) {

            } else {
                TUTORIAL.isInProgress = false;
            }

        }
    }

}

// prompt images
let mouseRightKeyDark = new Image(); mouseRightKeyDark.src = "./imgs/KeyPrompts/Mouse_Right_Key_Dark.png";
let mouseLeftKeyDark = new Image(); mouseLeftKeyDark.src = "/imgs/KeyPrompts/Mouse_Left_Key_Dark.png";
let questionKeyDark = new Image(); questionKeyDark.src = "/imgs/KeyPrompts/Question_Key_Dark.png";
//arrow keys could go here ->
let altKeyDark = new Image(); altKeyDark.src = "imgs/KeyPrompts/Alt_Key_Dark.png";
//left click reuses