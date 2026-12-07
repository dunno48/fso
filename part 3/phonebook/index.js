const express = require('express')
const morgan = require('morgan')
const app = express()

morgan.token('body', (req) => {
  return req.body ? JSON.stringify(req.body) : ''
})

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('dist'))

const generateId = () => {
    return String(Math.floor(Math.random() * 10000))
}
        
let notes = [
    { 
        "id": "1",
        "name": "Arto Hellas", 
        "number": "040-123456"
    },
    { 
        "id": "2",
        "name": "Ada Lovelace", 
        "number": "39-44-5323523"
    },
    { 
        "id": "3",
        "name": "Dan Abramov", 
        "number": "12-43-234345"
    },
    { 
        "id": "4",
        "name": "Mary Poppendieck", 
        "number": "39-23-6423122"
    }
]
        
app.get('/api/persons', (request, response) => {
    response.json(notes)
})
        
app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const note = notes.find(note => note.id === id)
    if (note) {
        response.json(note)
    } else {
        response.status(404).end()
    }
})
        
app.post('/api/persons', (request, response) => {
    const body = request.body
    if (!body) return response.status(400).json({
        error: 'body is missing'
    })
    if (!body.name || !body.number) {
        return response.status(400).json({ 
            error: 'name or number is missing' 
        })
    }
    if (notes.some(n => n.name === body.name)) return response.status(409).json({
        error: 'name must be unique'
    })
    
    const person = {
        id: generateId(),
        name: body.name,
        number: body.number
    }
    notes = [...notes, person]
    response.status(201).location(`/api/persons/${person.id}`).json(person)
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const found = notes.find(person => person.id === id);
    if (!found) return response.status(404).json({ error: 'Person not found' }).end();
    
    notes = notes.filter(person => person.id !== id)
    response.status(204).end()
})

app.get('/info', (request, response) => {
    const date = new Date()
    response.send(`<p>Phonebook has info for ${notes.length} people</p><p>${date}</p>`)
})

const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}


app.use(unknownEndpoint)

const PORT = 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})