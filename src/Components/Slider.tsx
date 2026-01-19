type SliderProps = {
    physicsConfigValue: number;
    name: string;
    step: number;
    minValue: number;
    maxValue: number;
    onChange: (arg: HTMLInputElement) => void;
};

export default function Slider({physicsConfigValue, name, step, minValue, maxValue, onChange}: SliderProps) {
    return (
        <label>{name}: {physicsConfigValue}
		    <input 
                type="range" 
                name={name}
                id={name}
                min={minValue}
                max={maxValue}
                step={step}
                value={physicsConfigValue}
                onChange={(e) => onChange(e.target)}
            />
        </label>
    )
}