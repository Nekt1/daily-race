import type Car from "../../GameObjects/Car";
import type Drawable from "../Drawable";

export default class CarDrawable implements Drawable {
    width: number;
    height: number;
    car: Car;

    constructor(car: Car) {
        this.car = car;
        this.width = 28;
        this.height = 10;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = 'black';
        ctx.save()
        ctx.translate(this.car.position.x, this.car.position.y);
        ctx.rotate(this.car.carHeadingAngle);
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        ctx.restore();
    }
}