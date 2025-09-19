import React, { useState } from 'react';
import "./Country.css"


const Country = ({country, handleVisitedCountries}) => {
    
    const {name, flags, population, area, capital, region, currencies, languages} = country;
    const langValue = Object.values(languages.languages)
    
    const firstKey = Object.values(currencies.currencies)
    
    

    

    const[visited, setVisited] = useState(false)
    const handleVisited = ()=>{
        
        if(visited){
            setVisited(false)
        }
        else{
            setVisited(true)
        }
        handleVisitedCountries(country)
    }
    
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={flags?.flags?.png} alt={flags?.flags?.alt} />
            <h3>Name:{name?.common} </h3>
            <p>Population: {population?.population}</p>
            <p>Capital: {capital?.capital[0]}</p>
            <p>Region: {region?.region}</p>
            <p>Currencies: {firstKey[0]?.name}</p>
            <p>Language: {langValue[0]}</p>
            <p>Area: {area?.area > 300000? 'Big country': "Small country"} </p>
            <button onClick={handleVisited}>
                {
                    visited? 'Visited':'Not Visited'
                }
            </button>
        </div>
    );
};

export default Country;