import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountry }) => {
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
    handleVisitedCountry(country);
  };
  const {
    name: { common, official },
    capital: {
      capital: [capital],
    },
    flags: {
      flags: { png },
    },
    area: { area },
    population: { population },
    currencies: { currencies },
  } = country;

  const currencyObj = Object.values(currencies || {})[0] || {};
  const { name: currency, symbol } = currencyObj;
  return (
    <div className={`country-details ${visited && "country-visited"}`}>
      <img src={png} alt={png} className="img-class" />
      <p>Country: {common}</p>
      <p>Capital: {capital}</p>

      <p>
        Population: {population}/
        {area > 100000 ? "Big Country" : "Small Country"}
      </p>
      <p>
        Currency: {currency}/{symbol}
      </p>

      {visited === false ? (
        <p style={{ color: "red" }}>Not visited</p>
      ) : (
        <p style={{ color: "green" }}>Visited</p>
      )}
      <button className="btn" onClick={handleVisited}>
        {visited ? "Not Visited" : "Visited"}
      </button>
    </div>
  );
};

export default Country;
