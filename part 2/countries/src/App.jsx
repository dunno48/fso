import { useState } from "react"
import counteryService from "./services/countries"
import { useEffect } from "react"
import weatherService from "./services/weather"

const CountryDetails = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    weatherService.getWeather(country.latlng[0], country.latlng[1]).then((data) => {
      setWeather(data)
      console.log(data)
    })
  }, [country])

  const getCelsius = (kelvin) => {
    return (kelvin - 273.15).toFixed(2)
  }

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital {country.capital}</p>
      <p>Area {country.area}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={`Flag of ${country.flags.alt}`} />
      {weather && (
        <div>
          <h2>Weather in {country.capital}</h2>
          <p>Temperature {getCelsius(weather.main.temp)} °C</p>
          <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`} alt={weather.weather.description} />
          <p>Wind {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  )
}

const List = ({ countries, selectedCountry, setSelectedCountry }) => {
  if (countries.length === 0) {
    return <p>No matches</p>
  }

  if (countries.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  if (countries.length === 1) {
    console.log(countries[0])
    return <CountryDetails country={countries[0]} />
  }

  return (
    <ul>
      {countries.map((country) => (
        <li key={country.name.common}>{country.name.common} <button onClick={() => setSelectedCountry(country)}>Show</button></li>
      ))}
      {selectedCountry && <CountryDetails country={selectedCountry} />}
    </ul>
  )
}

function App() {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null)

  const filteredCountries = countries.filter((country) => {
    return country.name.common.toLowerCase().includes(filter.toLowerCase())
  })

  useEffect(() => {
    counteryService.getAll().then((response) => {
      setCountries(response)
      console.log(response)
    })
  }, [])

  return (
    <>
      <div>
        find countries <input value={filter} onChange={(e) => {
          setFilter(e.target.value)
          setSelectedCountry(null)
        }} />
      </div>
      <List countries={filteredCountries} selectedCountry={selectedCountry} setSelectedCountry={setSelectedCountry} />

    </>
  )
}

export default App
