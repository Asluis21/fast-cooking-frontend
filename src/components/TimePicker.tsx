import styleInput from './input.module.css';
import { textHelper } from '../helper/TextHelper';
import TimeKeeperModule from 'react-timekeeper';
import { useState } from 'react';

// react-timekeeper is a CommonJS package. In Vite's dev server the default
// import can arrive as the whole exports object ({ default: Component }),
// so we unwrap it when needed.
const TimeKeeper =
    (TimeKeeperModule as unknown as { default?: typeof TimeKeeperModule }).default
    ?? TimeKeeperModule;

interface TimePickerDetails {
    name: string,
    label: string,
    value: string,                      
    onChange: (value: string) => void,  
}

export function TimePicker({ name, label, value, onChange }: TimePickerDetails){

    const [open, setOpen] = useState(false);

    return (
        
        <div className={`${styleInput.inputBox}`}>
            <label 
                htmlFor={name}
                className={styleInput.customLabel}>
                {textHelper(label)}
            </label>

            <input
                id={name}
                name={name}
                className="form-control"
                value={value}
                readOnly
                onClick={() => setOpen(true)}
            />

            {open && (
                <TimeKeeper
                    time={value}
                    onChange={t => onChange(t.formatted24)}
                    hour24Mode
                    switchToMinuteOnHourSelect
                    closeOnMinuteSelect
                    onDoneClick={() => setOpen(false)}
                />
            )}
        </div>
    )
}