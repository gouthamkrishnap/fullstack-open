import { useState, useEffect } from 'react'
import axios from 'axios'
import Find from './components/Find'
import Result from './components/Result'

const App = () => {
	const [newValue, setNewValue] = useState("")
	const [countries, setCountries] = useState([])
	const [selectedCountry, setSelectedCountry] = useState(null)

	useEffect(() => {
		axios
			.get('https://studies.cs.helsinki.fi/restcountries/api/all')
			.then(response => setCountries(response.data))
	}, [])

	const filteredCountries = countries.filter(country => 
		country.name.common.toLowerCase().includes(
			newValue.toLowerCase()
		)
	)

	const message = filteredCountries.length > 10 
		? "Too many matches, specify another filter" : null

	const handleValueChange = (event) => {
		setNewValue(event.target.value)
		setSelectedCountry(null)
	}

	return (
		<div>
			<Find value={newValue} handle={handleValueChange}/>
			<Result 
				result={filteredCountries} 
				message={message}
				selectedCountry={selectedCountry}
				setSelectedCountry={setSelectedCountry}
			/>
		</div>
	)
}

export default App