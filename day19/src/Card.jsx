import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Card() {
    const { country } = useParams();
    // const [data, setData] = useState([]);
    let obj={
        india:{
            capital:"delhi",
            population:"1.4 Billion",
            language:"Hindi",
            currency:"rupee",
            flag:"https://flagcdn.com/w320/in.png",
            continent:"asia"
        },
        usa:{
            capital:"washington",
            population:"331 million",
            language:"English",
            currency:"USD",
            flag:"https://flagcdn.com/w320/us.png",
            continent:"north america"
        },
        china:{
            capital:"beijing",
            population:"1.4 billion",
            language:"Mandarin",
            currency:"CNY",
            flag:"https://flagcdn.com/w320/cn.png",
            continent:"asia"
        }
    }

    // async function fetchdata() {
    //    /* try {
    //         let res = await fetch("https://dummyjson.com/products");
    //         let responseData = await res.json();
    //         console.log(responseData.products);
    //         setData(responseData.products);
    //     } catch (error) {
    //         console.error("Error fetching products:", error)
    //     }*/
    // }

    // useEffect(() => {
    //     fetchdata();
    // }, []);

    const countryData = obj[country?.toLowerCase()];

    return (
        <div>
            {countryData ? (
                <div>
                    <img src={countryData.flag} alt={country} style={{width: "200px"}} />
                    <h1>{country?.toUpperCase()}</h1>
                    <p><strong>Capital:</strong> {countryData.capital}</p>
                    <p><strong>Population:</strong> {countryData.population}</p>
                    <p><strong>Language:</strong> {countryData.language}</p>
                    <p><strong>Currency:</strong> {countryData.currency}</p>
                    <p><strong>Continent:</strong> {countryData.continent}</p>
                </div>
            ) : (
                <p>Country not found</p>
            )}
        </div>
    )
}
