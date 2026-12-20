import { Link as RouterLink } from 'react-router-dom'
import type { IconType } from 'react-icons'
import style from './link.module.css';

interface LinkDetails {
    text: string,
    redirectTo: string,
    buttonMode?: boolean,
    icon?: IconType,
}

export function Link({text, redirectTo, buttonMode, icon: Icon}: LinkDetails){

    return (
        <RouterLink
            to={redirectTo}
            className={buttonMode ? `btn ${style.btnCustom} d-inline-flex align-items-center gap-2` : undefined}
        >
            {Icon && <Icon />}
            {text}
        </RouterLink>
    )
}
