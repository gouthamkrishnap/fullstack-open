import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'
import phoneBookServices from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newSearch, setNewSearch] = useState('')
  const [newMessage, setNewMessage] = useState(null)
  const [newError, setNewError] = useState(null)

  const hook = () => {
    phoneBookServices
      .getAll()
      .then(initialData => setPersons(initialData))
  }
  useEffect(hook, [])

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearch = (event) => {
    setNewSearch(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()

    const newObject = { 
      name: newName,
      number: newNumber,
    }

    if (persons.some(person => person.name === newName)) {
      const confirmation = confirm(`${newName} is already added to phonebook, replace the old number With a new one?`)
      
      if(confirmation){
        const p = persons.find(person => person.name === newName)
        phoneBookServices
          .update(newObject, p.id)
            .then(data => {
              setPersons(prevPersons => 
                prevPersons.map(person => 
                  person.id === p.id ? data : person
                )
              )
              setNewName('')
              setNewNumber('')
              setNewError(null)
              setNewMessage(`number changed for ${p.name}`)
              setTimeout(() => {
                setNewMessage(null)
              }, 5000);
            })
            .catch(() => {
              setNewMessage(null)
              setNewError(
                `Information of ${p.name} has already been removed from server`
              )
              setTimeout(() => {
                setNewError(null)
              }, 5000)

              setPersons(prevPersons => 
                prevPersons.filter(person => person.id !== p.id)
              )
            })
      }
      return
    }

    phoneBookServices
      .create(newObject)
        .then(data => {
          setPersons(persons.concat(data))
          setNewName("")
          setNewNumber("")
          setNewError(null)
          setNewMessage(`Added ${data.name}`)
          setTimeout(() => {
            setNewMessage(null)
          }, 5000)
        })
        .catch(error => {
          setNewMessage(null)
          setNewError(error.response.data.error)
          setTimeout(() => {
            setNewError(null)
          }, 5000);
        })
  }

  const deletePerson = (id) => {
    const name = persons.find(person => person.id === id).name
    const confirmation = confirm(`Delete ${name}?`)

    if(confirmation){
      phoneBookServices
        .remove(id)
        .then(() => {
          setPersons( prevPersons => 
            prevPersons.filter(person => 
              person.id !== id
          ))
        })
        .catch(() => {
          setNewMessage(null)
          setNewError(`Information of ${name} has already been removed from server`)
          setTimeout(() => {
            setNewError(null)
          }, 5000)
          setPersons(prevPersons =>
            prevPersons.filter(person => person.id !== id)
          )
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={newMessage} error={newError}/>
      <Filter newSearch={newSearch} handleSearch={handleSearch}/>
      <h2>add a new</h2>
      <PersonForm 
        addPerson={addPerson} 
        newName={newName} 
        newNumber={newNumber} 
        handleNameChange={handleNameChange} 
        handleNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons 
        persons={persons}
        newSearch={newSearch}
        deletePerson={deletePerson}
      />
    </div>
  )
}

export default App