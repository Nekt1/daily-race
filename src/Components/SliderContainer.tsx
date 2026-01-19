import type { CarPhysicsConfig } from "../Configuration/CarPhysics"
import Slider from "./Slider"

type SliderContainerProps = {
    carPhysicsConfig: CarPhysicsConfig;
    onChange: (arg: HTMLInputElement) => void;
    copyHandler: () => void;
}


export default function SliderContainer({carPhysicsConfig, onChange, copyHandler}: SliderContainerProps) {
    return (
        <div className="sliderContainer">
            <Slider
                physicsConfigValue={carPhysicsConfig.enginePower}
                name="enginePower"
                step={0.005}
                minValue={0.01}
                maxValue={0.1}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.steeringAmount}
                name="steeringAmount"
                step={0.5}
                minValue={0.5}
                maxValue={20}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.brakePower}
                name="brakePower"
                step={0.01}
                minValue={-0.2}
                maxValue={-0.01}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.damping}
                name="damping"
                step={0.001}
                minValue={0.970}
                maxValue={0.999}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.maxTurnCoefficient}
                name="maxTurnCoefficient"
                step={0.05}
                minValue={0.1}
                maxValue={2}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.maxThrottle}
                name="maxThrottle"
                step={0.05}
                minValue={1}
                maxValue={3}
                onChange={onChange}
            ></Slider>
            <Slider
                physicsConfigValue={carPhysicsConfig.maxReverse}
                name="maxReverse"
                step={0.05}
                minValue={0.5}
                maxValue={2.5}
                onChange={onChange}
            ></Slider>
            <button onClick={copyHandler}>copy settings</button>
        </div>
    )
}