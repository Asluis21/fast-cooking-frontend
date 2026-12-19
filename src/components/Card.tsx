import styles from './card.module.css';

interface CardItem{
    title:string,
    description:string,
    region:string,
    redirectTo?:string
}


export function Card({title, description, region, redirectTo}:CardItem){

    const content = (
        <div className={styles.card}>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardDescription}>{description}</p>
            <hr />
            <span>{region}</span>
        </div>
    )

    if(redirectTo){
        return (
            <a href={redirectTo} className={styles.link}>
                {content}
            </a>
        )
    }

    return <div>{content}</div>
}