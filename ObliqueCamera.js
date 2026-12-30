export default class ObliqueCamera {

    constructor() {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.yaw = 0;
        this.pitch = 0;
    }

    getProjectedPoint(x, y, z) {
        return [
            x - this.x,
            y - this.y - z - this.z // +y is positive on a canvas
        ];
    }
}
