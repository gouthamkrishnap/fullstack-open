const Result = ({result, message}) => {
	if(message){
		return(
			<p>{message}</p>
		)
	}

	if (result.length === 0) {
		return <p>No matches found</p>
	}
	
	if(result.length === 1){
		return (
			<div>
				{result.map(country => (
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

					</div>
				))}
			</div>
		)
	}

	return (
		<ul>
			{result.map(country => 
				<li key={country.name.common}>
					{country.name.common}
				</li>
			)}
		</ul>
	)
}

export default Result