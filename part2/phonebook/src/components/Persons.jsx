const Person = ({person, deletePerson}) => {
	return (
		<div>
			<p>{person.name} {person.number}</p>
			<button onClick={() => deletePerson(person.id)}>
				delete
			</button>
		</div>
	)
}

const Persons = ({persons, newSearch, deletePerson}) => {
	return (
		<div>
		{persons
		.filter(person => 
			person.name.toLowerCase().includes(newSearch.toLowerCase()))
		.map(person => 
			<Person 
				key={person.id}
			  person={person}
				deletePerson={deletePerson}
			/>
		)}
		</div>
	)
}

export default Persons