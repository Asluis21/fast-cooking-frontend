import { textHelper } from '../helper/TextHelper';
import styleInput from './input.module.css';

interface InputTextAreaDetails{
    placeholder?:string,
    name:string,
    label:string,
    autofocus?:boolean,
    onChange:(value :string) => void,
    value:string
}

export function InputTextArea({
        placeholder = "Type here...", 
        name, 
        label,
        autofocus = false,
        onChange,
        value,
    } : InputTextAreaDetails){

    return (

        <div className={`${styleInput.inputBox}`}>
            <label 
                htmlFor={name}
                className={styleInput.customLabel}>
                {textHelper(label)}
            </label>
    
            <textarea 
                className={`form-control`} 
                placeholder={placeholder}
                id={name}
                autoFocus={autofocus}
                autoComplete='off'
                value={value}
                onChange={e => onChange(e.target.value)}
            ></textarea>
        </div>

    )
}