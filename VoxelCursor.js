export default class VoxelCursor {

    constructor() {

        this.onVerticalPlane = true;
        this.typingDirection = { x: 1, y: 0 };
        
        this.x = 0;
        this.y = 0;
        this.z = 0;

        this.lastSelected = {
            x: 0,
            y: 0,
            z: 0
        };
    }

    select(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.lastSelected.x = x;
        this.lastSelected.y = y;
        this.lastSelected.z = z;
    }

    selectCurrent() {
        this.lastSelected.x = this.x;
        this.lastSelected.y = this.y;
        this.lastSelected.z = this.z;
    }

    moveHorizontal(offset) {
        this.x += this.typingDirection.x * offset;
        this.y += this.typingDirection.y * offset;
    }

    moveVertical(offset) {
        if (this.onVerticalPlane) {
            this.z += offset;
            return;
        }

        if (this.typingDirection.x == 0) {
            this.x += this.typingDirection.y * offset;
            return;
        }

        if (this.typingDirection.y == 0) {
            this.y -= this.typingDirection.x * offset;
            return;
        }
    }

    moveDepth(offset) {
        // DRY violation, the only character difference with moveVertical is 
        //  v this bang operator.
        if (!this.onVerticalPlane) {
            this.z += offset;
            return;
        }

        if (this.typingDirection.x == 0) {
            this.x -= this.typingDirection.y * offset;
            return;
        }

        if (this.typingDirection.y == 0) {
            this.y += this.typingDirection.x * offset;
            return;
        }
    }

    newLine(offset) {
        this.select(this.lastSelected.x, this.lastSelected.y, this.lastSelected.z);
        this.moveVertical(-offset);
        this.selectCurrent();
    }
    
}
