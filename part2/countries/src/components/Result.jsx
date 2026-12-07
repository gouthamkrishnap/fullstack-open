import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const Result = ({
	result,
	message, 
	selectedCountry, 
	setSelectedCountry
}) => {
	
	const [weather, setWeather] = useState(null)

	const countryToShow = selectedCountry || (
		result.length === 1 ? result[0] : null
	)

	useEffect(() => {
		setWeather(null)

		if(!countryToShow){
			return
		}

		const latLng = countryToShow.capitalInfo?.latlng

		if (!latLng) {
      return
    }

		weatherService
			.getWeather(latLng[0], latLng[1])
			.then(data => {
				setWeather(data)
			})
			.catch(error => {
				console.log('Weather request failed:', error.message)
			})

	}, [countryToShow])

	const handleCountry = (country) => {
		return (
			<div key={country.name.common}>
	
				<h1>{country.name.common}</h1>
				<p>Capital: {country.capital?.join(', ')}</p>
				<p>Area: {country.area}</p>
	
				<h2>Languages</h2>
				<ul>
					{Object.values(country.languages).map(language => 
						<li key={language}>
							{language}
						</li>
					)}
				</ul>
	
				<img src={country.flags.png} alt={country.flags.alt}/>

				<h2>Weather in {country.capital?.join(', ')}</h2>
				{weather && (
					<div>
						<p>Temperature: {weather.main.temp} °C</p>

						<img
							src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
							alt={weather.weather[0].description}
						/>

						<p>Wind: {weather.wind.speed} m/s</p>
					</div>
				)}
			</div>
		)
	}
	
	if(message){
		return(
			<p>{message}</p>
		)
	}

	if (countryToShow) {
    return (
      <div>
        {handleCountry(countryToShow)}
        {selectedCountry && (
					<button onClick={() => setSelectedCountry(null)}>
						Back
					</button>
				)}
      </div>
    )
  }


	if (result.length === 0) {
		return <p>No matches found</p>
	}

	return (
		<ul>
			{result.map(country => 
				<li key={country.name.common}>
					{country.name.common}
					<button onClick={() => setSelectedCountry(country)}>
						show
					</button>
				</li>
			)}
		</ul>
	)
}

export default Result