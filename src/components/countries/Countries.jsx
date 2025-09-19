import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"
const Countries = ({countriesPromise}) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (country)=>{
        console.log('handle visited countries clicked',country)
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
    }
    const countriesData = use(countriesPromise);
    
    const countries = countriesData.countries;
    

   
   
    return (
       <div>
        <h2>Total country visited: {visitedCountries.length}</h2>
         <div className='countries'>
            
            {
                countries.map(country=> <Country key={country?.cca3?.cca3} country={country}

                    handleVisitedCountries={handleVisitedCountries}
                ></Country>)
            }

           
        </div>
       </div>
    );
};

export default Countries;