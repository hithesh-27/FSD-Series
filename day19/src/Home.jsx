import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate();
    const [sortOrder, setSortOrder] = useState(null);
    
    const countries = ["india", "usa", "china"];
    
    const getSortedCountries = () => {
        let sorted = [...countries];
        if (sortOrder === "asc") {
            sorted.sort();
        } else if (sortOrder === "desc") {
            sorted.sort().reverse();
        }
        return sorted;
    };
    
    const handleButtonClick = (country) => {
        navigate(`/card/${country}`);
    };

    const sortedCountries = getSortedCountries();

    return (
        <div style={{padding: '20px', fontFamily: 'Arial, sans-serif'}}>
            <h1>Welcome to the Country Info App</h1>
            <p>Select a country to see its details</p>
            
            <div style={{marginBottom: '20px'}}>
                <h2>Sorting Options:</h2>
                <button 
                    onClick={() => setSortOrder("asc")}
                    style={{
                        padding: '10px 20px', 
                        margin: '5px', 
                        cursor: 'pointer',
                        backgroundColor: sortOrder === "asc" ? '#4CAF50' : '#f0f0f0',
                        color: sortOrder === "asc" ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                >
                    A-Z
                </button>
                <button 
                    onClick={() => setSortOrder("desc")}
                    style={{
                        padding: '10px 20px', 
                        margin: '5px', 
                        cursor: 'pointer',
                        backgroundColor: sortOrder === "desc" ? '#4CAF50' : '#f0f0f0',
                        color: sortOrder === "desc" ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                >
                    Z-A
                </button>
                <button 
                    onClick={() => setSortOrder(null)}
                    style={{
                        padding: '10px 20px', 
                        margin: '5px', 
                        cursor: 'pointer',
                        backgroundColor: sortOrder === null ? '#2196F3' : '#f0f0f0',
                        color: sortOrder === null ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                >
                    Reset
                </button>
            </div>
            
            <div style={{marginBottom: '20px'}}>
                <h2>Using Buttons:</h2>
                {sortedCountries.map((country) => (
                    <button 
                        key={country}
                        onClick={() => handleButtonClick(country)}
                        style={{padding: '10px 20px', margin: '5px', cursor: 'pointer'}}
                    >
                        {country.charAt(0).toUpperCase() + country.slice(1)}
                    </button>
                ))}
            </div>

            <div style={{marginBottom: '20px'}}>
                <h2>Using Links:</h2>
                <ul>
                    {sortedCountries.map((country) => (
                        <li key={country}><a href={`/card/${country}`}>{country.charAt(0).toUpperCase() + country.slice(1)}</a></li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
