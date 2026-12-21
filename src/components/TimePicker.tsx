import styleInput from './input.module.css';
import { textHelper } from '../helper/TextHelper';
import TimeKeeperModule from 'react-timekeeper';
import { useEffect, useRef, useState } from 'react';
import timePickerStyle from './timepicker.module.css'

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
    const boxRef = useRef<HTMLDivElement>(null);

    // close on outside click or Escape, only while the clock is open
    useEffect(() => {
        if (!open) return;

        const onPointerDown = (e: MouseEvent) => {
            if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [open]);

    return (

        <div ref={boxRef} className={`${styleInput.inputBox}`}>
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
                <div className={timePickerStyle.popup}>
                    <TimeKeeper
                        time={value}
                        onChange={t => onChange(t.formatted24)}
                        hour24Mode
                        switchToMinuteOnHourSelect
                        closeOnMinuteSelect
                        onDoneClick={() => setOpen(false)}
                    />
                </div>
            )}
        </div>
    )
}