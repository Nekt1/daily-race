export type CarPhysicsConfig = {
    enginePower: number;
    brakePower: number;
    maxThrottle: number;
    maxReverse: number;
    damping: number;
    wheelbase: number;
    steeringAmount: number;
    maxTurnCoefficient: number;
}

export const defaultCarPhysics: CarPhysicsConfig = {
    enginePower: 0.045,
    brakePower: -0.05,
    maxThrottle: 2,
    maxReverse: 1.5,
    steeringAmount: 5,
    damping: 0.99,
    wheelbase: 3,
    maxTurnCoefficient: 0.5
}