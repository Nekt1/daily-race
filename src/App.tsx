import { useEffect, useRef, useState } from "react";
import CarDrawable from "./Drawables/CarDrawable/CarDrawable";
import Car from "./GameObjects/Car";
import "./style.css";
import type Drawable from "./Drawables/Drawable";
import { defaultCarPhysics } from "./Configuration/CarPhysics";
import SliderContainer from "./Components/SliderContainer";
import trackImage from './assets/track.png';

const drawables: Drawable[] = [];

const CANVAS_HEIGHT = 700;
const CANVAS_WIDTH = 700;
const MAX_FPS = 60;
const FRAME_INTERVAL = 1000 / MAX_FPS;

function App() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const trackImageRef = useRef<HTMLImageElement | null>(null);
    const animationRef = useRef<number | null>(null);
    const previousTimeRef = useRef<number>(performance.now());

    const carRef = useRef<Car | null>(null);
    const drawableCarRef = useRef<CarDrawable | null>(null);
    const [physics, setPhysics] = useState(defaultCarPhysics);

    if (!carRef.current) {
        carRef.current = new Car(physics);
    }

    if (!drawableCarRef.current) {
        if (carRef.current) {
            drawableCarRef.current = new CarDrawable(carRef.current);
            drawables.push(drawableCarRef.current);
        }
    }

	useEffect(() => {
		const img = new Image();
		img.src = trackImage;

		img.onload = () => {
			trackImageRef.current = img;
		}
	}, [trackImage])

    useEffect(() => {
        if (!canvasRef.current) return;
        ctxRef.current = canvasRef.current.getContext("2d");
    }, []);

    useEffect(() => {
        if (carRef.current) carRef.current.physicsConfig = physics;
    }, [physics]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!carRef.current) return;
            switch (e.key.toLowerCase()) {
                case "w":
                case "arrowup":
                    carRef.current.isAccelerating = true;
                    break;
                case "s":
                case "arrowdown":
                    carRef.current.isBraking = true;
                    break;
                case "a":
                case "arrowleft":
                    carRef.current.isTurningLeft = true;
                    break;
                case "d":
                case "arrowright":
                    carRef.current.isTurningRight = true;
                    break;
            }
        };

        const handleKeyUp = (e: KeyboardEvent) => {
            if (!carRef.current) return;
            switch (e.key.toLowerCase()) {
                case "w":
                case "arrowup":
                    carRef.current.isAccelerating = false;
                    break;
                case "s":
                case "arrowdown":
                    carRef.current.isBraking = false;
                    break;
                case "a":
                case "arrowleft":
                    carRef.current.isTurningLeft = false;
                    break;
                case "d":
                case "arrowright":
                    carRef.current.isTurningRight = false;
                    break;
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, []);

    function gameLoop(timestamp: number) {
        const deltaTime = timestamp - previousTimeRef.current;
        previousTimeRef.current = timestamp;
        const deltaTimeMultiplier = deltaTime / FRAME_INTERVAL;
        const ctx = ctxRef.current;
        if (!ctx) return;
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

		if (trackImageRef.current) {
			ctx.drawImage(trackImageRef.current, 0, 0);
		}

        if (carRef.current) carRef.current.updatePosition(deltaTimeMultiplier);

        drawables.forEach((drawable) => {
            drawable.draw(ctx);
        });

        animationRef.current = requestAnimationFrame(gameLoop);
    }

    useEffect(() => {
        animationRef.current = requestAnimationFrame(gameLoop);

        return () => {
            if (animationRef.current !== null) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    function handleSliderChange(event: HTMLInputElement): void {
        const { name, value } = event;
        setPhysics((prev) => {
            const newConfig = { ...prev, [name]: value };
            return newConfig;
        });
    }

    async function copyToClipboard() {
        if (!carRef.current) return;
        const outputJSON = JSON.stringify(
            carRef.current.physicsConfig,
            null,
            4,
        );
        await navigator.clipboard.writeText(outputJSON);
    }

    return (
        <div className="gameContainer">
            <canvas
                style={{ border: "1px solid black", backgroundColor: "white" }}
                ref={canvasRef}
                height={CANVAS_HEIGHT}
                width={CANVAS_WIDTH}
            ></canvas>
            <SliderContainer
                carPhysicsConfig={physics}
                onChange={handleSliderChange}
                copyHandler={copyToClipboard}
            ></SliderContainer>
        </div>
    );
}

export default App;
