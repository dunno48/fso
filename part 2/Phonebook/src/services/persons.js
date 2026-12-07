import axios from 'axios'

const url = 'http://localhost:3001/api/persons'

const getAll = () => {
    return axios.get(url).then(response => response.data)
}

const create = (newPersonObject) => {
    return axios.post(url, newPersonObject).then(response => response.data)
}

const updateNumber = (id, newPersonObject) => {
    return axios.put(`${url}/${id}`, newPersonObject).then(response => response.data)
}

const deleteById = (id) => {
    return axios.delete(`${url}/${id}`)
}

export default { getAll, create, updateNumber, deleteById }