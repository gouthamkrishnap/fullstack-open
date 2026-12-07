const Result = ({
	result,
	message, 
	selectedCountry, 
	setSelectedCountry
}) => {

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
	
			</div>
		)
	}
	
	if(message){
		return(
			<p>{message}</p>
		)
	}

	if (selectedCountry) {
    return (
      <div>
        {handleCountry(selectedCountry)}
        <button onClick={() => setSelectedCountry(null)}>
          Back
        </button>
      </div>
    )
  }


	if (result.length === 0) {
		return <p>No matches found</p>
	}

	if(result.length === 1){
		return (
			<div>
				{result.map(handleCountry)}
			</div>
		)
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