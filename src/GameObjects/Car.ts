import {
    addVectors,
    createVector,
    getInvertedVector,
    getVectorDotProduct,
    getVectorLength,
    lerpVectors,
    multiplyVector,
    normalizeVector,
    rotateVector,
    subtractVectors,
} from "../Vectors/vectorUtils";
import {
    type CarPhysicsConfig,
    defaultCarPhysics,
} from "../Configuration/CarPhysics";

export default class Car {
    physicsConfig: CarPhysicsConfig;
    isAccelerating: boolean;
    isBraking: boolean;
    isTurningLeft: boolean;
    isTurningRight: boolean;

    velocity = createVector(0, 0);
    accelerationVec = createVector(0, 0);
    position = createVector(50, 500);
    carHeadingAngle = 0;
    steeringAngle = 0;

    constructor(carPhysicsConfig: CarPhysicsConfig = defaultCarPhysics) {
        this.physicsConfig = carPhysicsConfig;
        this.isAccelerating = false;
        this.isBraking = false;
        this.isTurningLeft = false;
        this.isTurningRight = false;
    }

    updatePosition(deltaTimeMultiplier: number) {
        let turn = 0;
        if (this.isTurningLeft) turn -= 1;
        if (this.isTurningRight) turn += 1;

        const currentForwardVector = createVector(
            Math.cos(this.carHeadingAngle),
            Math.sin(this.carHeadingAngle),
        );
        this.accelerationVec = createVector(0, 0);

        if (this.isAccelerating) {
            this.accelerationVec = multiplyVector(
                currentForwardVector,
                this.physicsConfig.enginePower,
            );
        }

        if (this.isBraking) {
            this.accelerationVec = multiplyVector(
                currentForwardVector,
                this.physicsConfig.brakePower,
            );
        }

        this.velocity = addVectors(
            this.velocity, 
            multiplyVector(this.accelerationVec, deltaTimeMultiplier)
        );

        this.velocity = multiplyVector(
            this.velocity,
            Math.exp(this.physicsConfig.drag * deltaTimeMultiplier)
        );

        const speed = getVectorLength(this.velocity);

        if (speed > this.physicsConfig.maxThrottle) {
            this.velocity = multiplyVector(
                normalizeVector(this.velocity),
                this.physicsConfig.maxThrottle
            );
        }

        const maxTurnAtSpeed =
            this.physicsConfig.steeringAmount /
            (1 +
                getVectorLength(this.velocity) *
                    this.physicsConfig.maxTurnCoefficient);
        const steeringRadians = (turn * maxTurnAtSpeed * Math.PI) / 180;

        let frontWheelPosition = addVectors(
            this.position,
            multiplyVector(
                currentForwardVector,
                this.physicsConfig.wheelbase / 2,
            ),
        );

        let rearWheelPosition = subtractVectors(
            this.position,
            multiplyVector(
                currentForwardVector,
                this.physicsConfig.wheelbase / 2,
            ),
        );

        rearWheelPosition = addVectors(
                rearWheelPosition, 
                multiplyVector(this.velocity, deltaTimeMultiplier)
            );

        frontWheelPosition = addVectors(
            frontWheelPosition,
            multiplyVector(
                rotateVector(this.velocity, steeringRadians),
                deltaTimeMultiplier)
        );

        this.position = {
            x: (frontWheelPosition.x + rearWheelPosition.x) / 2,
            y: (frontWheelPosition.y + rearWheelPosition.y) / 2,
        };

        this.carHeadingAngle = Math.atan2(
            frontWheelPosition.y - rearWheelPosition.y,
            frontWheelPosition.x - rearWheelPosition.x,
        );

        const newForwardVector = createVector(
            Math.cos(this.carHeadingAngle),
            Math.sin(this.carHeadingAngle),
        );

        const dotProduct = getVectorDotProduct(
            newForwardVector,
            normalizeVector(this.velocity),
        );

        const currentTraction = (speed > this.physicsConfig.slip_speed) ? this.physicsConfig.traction_while_fast : this.physicsConfig.traction_while_slow;

        if (dotProduct < 0) {
            this.velocity = multiplyVector(
                getInvertedVector(newForwardVector),
                Math.min(this.physicsConfig.maxReverse, speed),
            );
        } else {
            const targetVelocity = multiplyVector(newForwardVector, speed);
            const t = 1 - Math.exp(-currentTraction * deltaTimeMultiplier);
            this.velocity = lerpVectors(
                this.velocity,
                targetVelocity,
                t
            )
        }
        console.log(speed);
    }
}
