const Person = ({person}) => {
	return (
		<p>{person.name} {person.number}</p>
	)
}

const Persons = ({persons, newSearch}) => {
	return (
		<div>
		{persons
		.filter(person => 
			person.name.toLowerCase().includes(newSearch.toLowerCase()))
		.map(person => 
			<Person key={person.id} person={person}/>)}
		</div>
	)
}

export default Persons