import { Link } from 'react-router-dom';
import styles from './card.module.css';

interface CardDetails{
    title:string,
    description:string,
    region:string,
    redirectTo?:string
}


export function Card({title, description, region, redirectTo}:CardDetails){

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
            <Link to={redirectTo} className={styles.link}>
                {content}
            </Link>
        )
    }

    return <div>{content}</div>
}