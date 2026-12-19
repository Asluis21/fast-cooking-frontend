import { Link as RouterLink } from 'react-router-dom'
import type { IconType } from 'react-icons'

interface LinkItem {
    text: string,
    redirectTo: string,
    buttonMode?: boolean,
    icon?: IconType,
}

export function Link({text, redirectTo, buttonMode, icon: Icon}: LinkItem){

    return (
        <RouterLink
            to={redirectTo}
            className={buttonMode ? 'btn btn-primary d-inline-flex align-items-center gap-2' : undefined}
        >
            {Icon && <Icon />}
            {text}
        </RouterLink>
    )
}
