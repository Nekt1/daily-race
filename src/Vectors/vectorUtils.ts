import type { PositionVector } from "./vectorTypes";

export function degToRad(deg: number) {
    return deg * (Math.PI / 180);
}

export function createVector(x: number, y: number): PositionVector {
    return { x, y };
}

export function multiplyVector(
    vector: PositionVector,
    s: number,
): PositionVector {
    return { x: vector.x * s, y: vector.y * s };
}

export function addVectors(
    vector1: PositionVector,
    vector2: PositionVector,
): PositionVector {
    return { x: vector1.x + vector2.x, y: vector1.y + vector2.y };
}

export function subtractVectors(
    vector1: PositionVector,
    vector2: PositionVector,
) {
    return { x: vector1.x - vector2.x, y: vector1.y - vector2.y };
}

export function getVectorLength(vector: PositionVector) {
    return Math.hypot(vector.x, vector.y);
}

export function normalizeVector(vector: PositionVector) {
    const length = getVectorLength(vector);
    return length === 0
        ? createVector(0, 0)
        : createVector(vector.x / length, vector.y / length);
}

export function rotateVector(vector: PositionVector, angle: number) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return createVector(
        vector.x * cos - vector.y * sin,
        vector.x * sin + vector.y * cos,
    );
}

export function getVectorAngle(vector: PositionVector) {
    return Math.atan2(vector.y, vector.x);
}

export function getVectorDotProduct(
    vector1: PositionVector,
    vector2: PositionVector,
) {
    return vector1.x * vector2.x + vector1.y * vector2.y;
}

export function getInvertedVector(vector: PositionVector) {
    return createVector(-vector.x, -vector.y);
}

function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
}

export function lerpVectors(
    vector1: PositionVector,
    vector2: PositionVector,
    t: number,
) {
    return {
        x: lerp(vector1.x, vector2.x, t),
        y: lerp(vector1.y, vector2.y, t),
    };
}
