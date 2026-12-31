import styleInput from './input.module.css';
import { textHelper } from '../helper/TextHelper';

interface SelectDetails{
    name:string,
    label:string
    items: string[]
    onChange:(value :string) => void,
    value:string,
}

export function Select({
    name, 
    label, 
    items, 
    value, 
    onChange
} : SelectDetails){

    return (
        <div className={`${styleInput.inputBox}`}>
            <label 
                htmlFor={name}
                className={styleInput.customLabel}>
                {textHelper(label)}
            </label>
            
            <select 
                className="form-control" 
                id={name} 
                name={name}
                value={value}
                onChange={e => onChange(e.target.value)}
            >
                <option value="" disabled>Choose...</option>
                
                {items.map(i => {
                    return (
                        <option key={i} value={i}>{textHelper(i)}</option>
                    )
                })}
            </select>
        </div>
    )
}