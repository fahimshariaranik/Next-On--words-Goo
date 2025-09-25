import React, { use } from 'react';

 const Country = ({CountryPromised}) => {
    const CountriedData= use(CountryPromised);
 const countris =CountriedData.countris
 console.log(countris);
 
 
    
    return (
        <div>
            <h2>In the Countrys.....</h2>
        </div>
    );
};

export default Country;