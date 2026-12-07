import styles from './title.module.css';

interface TitleDetails{
    title:string,
    subtitle?:string
}

export function Title({title, subtitle} : TitleDetails){

    return (
        <div className={styles.titleBox}>
            <h1 className={styles.title}>{title}</h1>
            { subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    )
}