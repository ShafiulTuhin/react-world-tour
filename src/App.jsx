import { Suspense } from "react";
import "./App.css";
import "./components/countries/Country/Country";
import Countries from "./components/countries/Countries";

const fetchCountries = async () => {
  const url = "https://openapi.programming-hero.com/api/all";
  const res = await fetch(url);
  return res.json();
};
function App() {
  const countryPromise = fetchCountries();
  return (
    <div id="">
      <Suspense fallback={<h4 className="loading">Loading countries...</h4>}>
        <Countries countryPromise={countryPromise}></Countries>
      </Suspense>
    </div>
  );
}

export default App;
