import axios from 'axios'

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'

const getAll = (value) => {
	return (
		axios
			.get(`${baseUrl}/${value}`)
			.then(response => response.name)
	)
}

export default {getAll}