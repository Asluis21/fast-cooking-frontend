import styleInput from './input.module.css';

interface InputDetails {
    placeholder?:string,
    name:string,
    label:string,
    autofocus?:boolean,
    onChange:(value :string) => void,
    value:string
}


export function InputText(
    {
        placeholder = "Type here...", 
        name, 
        label,
        autofocus = false,
        onChange,
        value,
    } : InputDetails){
    
        return (
        
        <div className={`${styleInput.inputBox}`}>
            <label 
                htmlFor={name}
                className={styleInput.customLabel}>
                {label}
            </label>
    
            <input 
                type="text" 
                className={`form-control`} 
                placeholder={placeholder}
                id={name}
                autoFocus={autofocus}
                autoComplete='off'
                value={value}
                onChange={e => onChange(e.target.value)}
            />
        </div>
    )
}