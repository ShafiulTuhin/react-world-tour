import React, { use, useState } from "react";
import Country from "./Country/Country";

const Countries = ({ countryPromise }) => {
  const countriesData = use(countryPromise);
  const countries = countriesData.countries;

  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountry = (country) => {
    const exists = visitedCountries.some(
      (visited) => visited.name.common === country.name.common,
    );

    if (!exists) {
      setVisitedCountries([...visitedCountries, country]);
    } else {
      const removeVisited = visitedCountries.filter(
        (visited) => visited.cca3.cca3 !== country.cca3.cca3,
      );
      setVisitedCountries(removeVisited);
    }
  };
  console.log(visitedCountries);

  return (
    <div>
      <div>
        <h2>Total Countries: {countries.length}</h2>
        <h3>Visited Countries: {visitedCountries.length}</h3>
        <ol className="visited">
          {visitedCountries.map((country) => (
            <div>
              <li key={country.cca3.cca3}>
                {country.name.common}{" "}
                <img
                  src={country.flags.flags.png}
                  alt=""
                  className="visited-img"
                />
              </li>
            </div>
          ))}
        </ol>
      </div>
      <div className="country">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
