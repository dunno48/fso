import { useEffect } from 'react'
import { useState } from 'react'
import personService from './services/persons'
import Notification from './components/Notification'

const Filter = ({ filter, setFilter }) => {
  return (
    <div>
      filter shown with <input value={filter} onChange={(event) => setFilter(event.currentTarget.value)} />
    </div>
  )
}

const PersonForm = ({ newName, setNewName, newNumber, setNewNumber, handleNameChange }) => {
  return (
    <form onSubmit={handleNameChange}>
      <div>
        name: <input value={newName} onChange={(event) => setNewName(event.currentTarget.value) } />
      </div>
      <div>
        number: <input value={newNumber} onChange={(event) => setNewNumber(event.currentTarget.value) } />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
  </form>
  )
}

const Persons = ({ persons, filter, handleDelete }) => {
  const filteredPersons = () => {
    if (filter === "") return persons
    return persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))
  }

  return (
  <ul>
    {filteredPersons().map(p => (
      <li key={p.name}>{p.name} {p.number} <button onClick={() => handleDelete(p.id, p.name)}>delete</button></li>
    ))}
  </ul>
  )
}


const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    personService.getAll().then(initialPersons => {
      setPersons(initialPersons)
    })
  }, [])

  const handleNameChange = (event) => {
    event.preventDefault()

    if (persons.some(person => person.name === newName)) {
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        const personToUpdate = persons.find(person => person.name === newName)
        personService.updateNumber(personToUpdate.id, {
          ...personToUpdate,
          number: newNumber
        }).then(returnedPerson => {
          setPersons(persons.map(p => p.id !== personToUpdate.id ? p : returnedPerson))
          setNewName("")
          setNewNumber("")
          setSuccessMessage(`Updated ${returnedPerson.name}'s number`)
          setTimeout(() => {
            setSuccessMessage(null)
          }, 5000)
        }).catch(error => {
          setErrorMessage(`Information of ${personToUpdate.name} has already been removed from server`)
          console.log(error)
          setTimeout(() => {
            setErrorMessage(null)
          }, 5000)
          setPersons(persons.filter(p => p.id !== personToUpdate.id))
        })
        return
      }
      return
    }
    const newPersonObject = {
      name: newName,
      number: newNumber
    }

    personService.create(newPersonObject).then(returnedPerson => {
      setPersons([...persons, returnedPerson])
    })

    setNewName("")
    setNewNumber("")
    setSuccessMessage(`Added ${newPersonObject.name}`)
    setTimeout(() => {
      setSuccessMessage(null)
    }, 5000)
  }

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      personService.deleteById(id).then(() => {
        setSuccessMessage(`Deleted ${name}`)
        setTimeout(() => {
          setSuccessMessage(null)
        }, 5000)
        setPersons(persons.filter(p => p.id !== id))
      }).catch(error => {
        setErrorMessage(`Information of ${name} has already been removed from server`)
        console.log(error)
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)
        setPersons(persons.filter(p => p.id !== id))
      })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={successMessage} type="success" />
      <Notification message={errorMessage} type="error" />
      <Filter filter={filter} setFilter={setFilter} />

      <h3>add a new</h3>
      <PersonForm 
        newName={newName}
        setNewName={setNewName}
        newNumber={newNumber}
        setNewNumber={setNewNumber}
        handleNameChange={handleNameChange}
      />

      <h3>Numbers</h3>
      <Persons persons={persons} filter={filter} handleDelete={handleDelete} />
    </div>
  )
}

export default App