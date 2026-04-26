export type CarPhysicsConfig = {
    enginePower: number;
    brakePower: number;
    maxThrottle: number;
    maxReverse: number;
    drag: number;
    wheelbase: number;
    steeringAmount: number;
    maxTurnCoefficient: number;
    slip_speed: number;
    traction_while_fast: number;
    traction_while_slow: number;
};

export const defaultCarPhysics: CarPhysicsConfig = {
    enginePower: 0.15,
    brakePower: -0.1,
    maxThrottle: 5.5,
    maxReverse: 1.5,
    steeringAmount: 6,
    drag: -0.01,
    wheelbase: 3,
    maxTurnCoefficient: 0.35,
    slip_speed: 5,
    traction_while_fast: 0.6,
    traction_while_slow: 0.9,
};
