import React from 'react'
import styles from './Card.module.css'

export default function card({ data }) {
    if (!data) {
        return null
    }
    
    return (
        <div className={styles.card}>
            <h1>{data.name}</h1>
            <h3>{data.email}</h3>
            <p>{data.review}</p>
            <p>{data.rating}</p>
        </div>
    )
}
