import styles from './title.module.css';

interface TitleDetails{
    text:string,
    subtitle?:string
}

export function Title({text, subtitle} : TitleDetails){

    return (
        <div className={styles.titleBox}>
            <h1 className={styles.title}>{text}</h1>
            { subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    )
}