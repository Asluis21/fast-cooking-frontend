import type { ReactNode } from "react"

export interface TabItemProps {
    title: string,
    idTab: string,
    children: ReactNode
}


export function TabItem({children}: TabItemProps){
    return (
        children
    )
}