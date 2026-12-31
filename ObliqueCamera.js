export default class ObliqueCamera {

    constructor() {
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.yaw = 0;
        this.pitch = 0;
    }

    getProjectedPoint(x, y, z) {

        const relativeX = x - this.x;
        const relativeY = y - this.y;
        const relativeZ = z - this.z;

        const radians = (Math.PI / 180) * this.yaw;
        const cos = Math.cos(radians);
        const sin = Math.sin(radians);

        const rotatedX = cos * relativeX + sin * relativeY;
        const rotatedY = cos * relativeY - sin * relativeX;

        const verticallyRotatedY = rotatedY * ((180 - this.pitch) / 180);
        //const verticallyRotatedZ = relativeZ * (this.pitch / 180);

        return [
            rotatedX,
            verticallyRotatedY - relativeZ, // +y is positive on a canvas
        ];
    }
}
