import type { IconType } from 'react-icons';
import buttonStyle from './button.module.css';

interface ButtonDetails {
    text: string,
    icon?: IconType,
    disabled?:boolean,
    onClick?: () => void,
    type?: 'button' | 'submit',
}

export function Button(
    {
        text,
        type = 'button',
        icon:Icon,
        onClick,
        disabled,
    }:ButtonDetails){
    return (
        <button 
            className={`btn ${buttonStyle.btnCustom}`}
            type={type}    
            onClick={onClick}
            disabled={disabled}
        >
            {Icon && <Icon />}
            {text}
        </button>
    )
}